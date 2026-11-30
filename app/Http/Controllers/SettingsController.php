<?php

namespace App\Http\Controllers;

use App\Enums\AutomationActionType;
use App\Enums\AutomationTriggerType;
use App\Enums\Permissions\Permission as PermissionEnum;
use App\Models\AutomationAction;
use App\Models\AutomationRule;
use App\Models\Label;
use App\Models\Permission as PermissionModel;
use App\Models\Priority;
use App\Models\Project;
use App\Models\Role;
use App\Models\User;
use App\Services\Automation\AutomationRuleService;
use App\Services\DeveloperPortal\DeveloperPortalService;
use App\Services\DeveloperPortal\DockerContainerService;
use App\Services\DeveloperPortal\ErrorLogService;
use App\Services\Export\ExportService;
use App\Services\Integrations\Github\GithubIntegrationService;
use App\Services\Integrations\Jira\JiraIntegrationService;
use App\Services\IssueTypeService;
use App\Services\LabelService;
use App\Services\NotificationRetentionService;
use App\Services\NotificationSettingService;
use App\Services\PermissionService;
use App\Services\PriorityService;
use App\Services\ProjectIntegrationService;
use App\Services\ProjectInvitationService;
use App\Services\ProjectMemberService;
use App\Services\ProjectService;
use App\Services\RoleService;
use App\Services\UserService;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Every settings tab is its own page with its own route
 * (`/settings/<tab>`, route name `settings.<tab>`) so that a request only
 * ever computes and ships the props that one tab actually renders — the
 * page previously served every tab's data on every visit. Shared shape:
 * each method renders `Settings/<Page>` and always passes `projects`,
 * which the Sidebar needs on every settings page; project-scoped tabs
 * additionally pass `memberProjects`/`selectedProjectId` for the project
 * switcher, resolved from the `?project=` query string.
 */
class SettingsController extends Controller
{
    public function __construct(
        protected UserService $userService,
        protected NotificationSettingService $notificationSettingService,
        protected NotificationRetentionService $notificationRetentionService,
        protected ProjectService $projectService,
        protected ProjectMemberService $projectMemberService,
        protected ProjectInvitationService $projectInvitationService,
        protected RoleService $roleService,
        protected PermissionService $permissionService,
        protected ProjectIntegrationService $projectIntegrationService,
        protected JiraIntegrationService $jiraIntegrationService,
        protected GithubIntegrationService $githubIntegrationService,
        protected LabelService $labelService,
        protected PriorityService $priorityService,
        protected IssueTypeService $issueTypeService,
        protected AutomationRuleService $automationRuleService,
        protected DeveloperPortalService $developerPortalService,
        protected DockerContainerService $dockerContainerService,
        protected ErrorLogService $errorLogService,
        protected ExportService $exportService,
    ) {}

    public function preferences(Request $request): Response
    {
        return Inertia::render('Settings/Preferences', [
            'projects' => $this->projects($request),
        ]);
    }

    public function profile(Request $request): Response
    {
        return Inertia::render('Settings/Profile', [
            'projects' => $this->projects($request),
        ]);
    }

    public function notifications(Request $request): Response
    {
        return Inertia::render('Settings/Notifications', [
            'projects' => $this->projects($request),
            'notificationSettings' => $this->notificationSettingService->getAllSettings($request->user()->id),
            'notificationRetention' => $this->notificationRetentionService->getSettings($request->user()->id),
        ]);
    }

    /**
     * Import & export: how much each dataset holds, the projects a whole
     * dataset can be exported from, and the projects the person may import
     * issues into (those whose role lets them create issues).
     */
    public function export(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);

        return Inertia::render('Settings/Export', [
            'projects' => $projects,
            'exportCounts' => $this->exportService->counts($user),
            'exportProjects' => $this->exportService->exportableProjects($user),
            'importProjects' => $projects
                ->filter(fn (Project $project) => $project->hasPermission($user, PermissionEnum::ISSUES_CREATE))
                ->map(fn (Project $project) => ['id' => $project->id, 'name' => $project->name, 'color' => $project->color])
                ->values(),
        ]);
    }

    public function securityAccess(Request $request): Response
    {
        return Inertia::render('Settings/SecurityAccess', [
            'projects' => $this->projects($request),
            'sessions' => $this->userService->getUserSessions($request->user()),
        ]);
    }

    /**
     * Guarded by the `developer-portal` middleware (APP_ENV=local +
     * developer.portal.view). The slow reads (Docker, the log file) are
     * deferred so the page paints first; the two lists page and search
     * independently through partial reloads.
     */
    public function developerPortal(Request $request): Response
    {
        $users = fn () => $this->developerPortalService->users(
            $request->integer(DeveloperPortalService::USERS_PER_PAGE),
            $request->string('users_search')->trim()->value() ?: null,
        );
        $projects = fn () => $this->developerPortalService->projects(
            $request->integer(DeveloperPortalService::PROJECTS_PER_PAGE),
            $request->string('projects_search')->trim()->value() ?: null,
        );

        return Inertia::render('Settings/DeveloperPortal', [
            'projects' => $this->projects($request),
            'totals' => fn () => $this->developerPortalService->totals(),
            'portalUsers' => $users,
            'portalProjects' => $projects,
            'containers' => Inertia::defer(fn () => $this->dockerContainerService->containers()),
            'errorLog' => Inertia::defer(fn () => $this->errorLogService->paginated($request->integer(ErrorLogService::PER_PAGE))),
        ]);
    }

    public function labels(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasLabelsAccess = $selectedProject?->hasPermission($user, PermissionEnum::LABELS_VIEW) ?? false;

        return Inertia::render('Settings/Labels', [
            ...$this->projectScope($projects, $selectedProject),
            'labels' => $hasLabelsAccess
                ? $this->mapLabels($this->labelService->getLabels($selectedProject))
                : [],
            'hasLabelsAccess' => $hasLabelsAccess,
            // Deliberately independent of $hasLabelsAccess: a custom role can be
            // granted a mutation permission (e.g. labels.create) without also
            // being granted labels.view, and that grant must still work.
            'canCreateLabels' => $this->can($selectedProject, $user, PermissionEnum::LABELS_CREATE),
            'canUpdateLabels' => $this->can($selectedProject, $user, PermissionEnum::LABELS_UPDATE),
            'canDeleteLabels' => $this->can($selectedProject, $user, PermissionEnum::LABELS_DELETE),
        ]);
    }

    public function priorities(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasPrioritiesAccess = $selectedProject?->hasPermission($user, PermissionEnum::PRIORITIES_VIEW) ?? false;

        return Inertia::render('Settings/Priorities', [
            ...$this->projectScope($projects, $selectedProject),
            'priorities' => $hasPrioritiesAccess
                ? $this->priorityService->getPrioritiesWithIssueCounts($selectedProject)
                    ->map(fn (Priority $priority) => [...$priority->toOption(), 'issueCount' => $priority->issues_count])
                    ->values()
                    ->all()
                : [],
            'hasPrioritiesAccess' => $hasPrioritiesAccess,
            // Independent of the view access, like the label tab: a role can be
            // granted a mutation permission without also being granted view.
            'canCreatePriorities' => $this->can($selectedProject, $user, PermissionEnum::PRIORITIES_CREATE),
            'canUpdatePriorities' => $this->can($selectedProject, $user, PermissionEnum::PRIORITIES_UPDATE),
            'canDeletePriorities' => $this->can($selectedProject, $user, PermissionEnum::PRIORITIES_DELETE),
        ]);
    }

    public function issueTypes(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasIssueTypesAccess = $selectedProject?->hasPermission($user, PermissionEnum::ISSUE_TYPES_VIEW) ?? false;
        $hasLabelsAccess = $selectedProject?->hasPermission($user, PermissionEnum::LABELS_VIEW) ?? false;

        return Inertia::render('Settings/IssueTypes', [
            ...$this->projectScope($projects, $selectedProject),
            'issueTypes' => $hasIssueTypesAccess
                ? $this->issueTypeService->getIssueTypes($selectedProject)
                : [],
            // Issue type templates pick from the project's labels, so this
            // tab needs the label catalog too.
            'labels' => $hasLabelsAccess
                ? $this->mapLabels($this->labelService->getLabels($selectedProject))
                : [],
            // Templates also pick a default priority from the project's scale.
            'priorities' => $this->priorityOptions($selectedProject, $user),
            'hasIssueTypesAccess' => $hasIssueTypesAccess,
            'canCreateIssueTypes' => $this->can($selectedProject, $user, PermissionEnum::ISSUE_TYPES_CREATE),
            'canUpdateIssueTypes' => $this->can($selectedProject, $user, PermissionEnum::ISSUE_TYPES_UPDATE),
            'canDeleteIssueTypes' => $this->can($selectedProject, $user, PermissionEnum::ISSUE_TYPES_DELETE),
            'canUpdateWorkflow' => $this->can($selectedProject, $user, PermissionEnum::WORKFLOW_UPDATE),
        ]);
    }

    public function members(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasRolesAccess = $this->hasRolesAccess($selectedProject, $user);

        return Inertia::render('Settings/Members', [
            ...$this->projectScope($projects, $selectedProject),
            'selectedProjectDetails' => $selectedProject ? [
                'name' => $selectedProject->name,
                'description' => $selectedProject->description,
                'color' => $selectedProject->color,
            ] : null,
            'members' => $selectedProject
                ? $this->mapMembers($this->projectMemberService->getMembers($selectedProject))
                : [],
            'pendingInvitations' => $selectedProject
                ? $this->mapInvitations($this->projectInvitationService->getPending($selectedProject))
                : [],
            // Needed to render the role pickers on each member row.
            'roles' => $hasRolesAccess
                ? $this->mapRoles($this->roleService->getRoles($selectedProject)->loadMissing('members'))
                : [],
            'canAssignRoles' => $selectedProject
                ? $selectedProject->hasPermission($user, PermissionEnum::ROLES_ASSIGN)
                : false,
            'canInviteMembers' => $this->can($selectedProject, $user, PermissionEnum::MEMBERS_INVITE),
            'canUpdateMemberRoles' => $this->can($selectedProject, $user, PermissionEnum::MEMBERS_UPDATE),
            'canRemoveMembers' => $this->can($selectedProject, $user, PermissionEnum::MEMBERS_DELETE),
            'canTransferOwnership' => $selectedProject ? $user->can('transferOwnership', $selectedProject) : false,
            'canUpdateProjectDetails' => $this->can($selectedProject, $user, PermissionEnum::PROJECT_UPDATE),
            'canDeleteProject' => $selectedProject
                ? $selectedProject->hasPermission($user, PermissionEnum::PROJECT_DELETE)
                : false,
        ]);
    }

    public function rolesManagement(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasSettingsAccess = $selectedProject?->hasPermission($user, PermissionEnum::SETTINGS_VIEW) ?? false;
        $hasRolesAccess = $this->hasRolesAccess($selectedProject, $user);

        return Inertia::render('Settings/RolesManagement', [
            ...$this->projectScope($projects, $selectedProject),
            'roles' => $hasRolesAccess
                ? $this->mapRoles($this->roleService->getRoles($selectedProject)->loadMissing('members'))
                : [],
            'permissions' => $hasRolesAccess
                ? $this->mapPermissions($this->permissionService->getAll())
                : [],
            'hasSettingsAccess' => $hasSettingsAccess,
            'canCreateRoles' => $hasRolesAccess && $selectedProject->hasPermission($user, PermissionEnum::ROLES_CREATE),
            'canUpdateRoles' => $hasRolesAccess && $selectedProject->hasPermission($user, PermissionEnum::ROLES_UPDATE),
            'canDeleteRoles' => $hasRolesAccess && $selectedProject->hasPermission($user, PermissionEnum::ROLES_DELETE),
        ]);
    }

    /**
     * The integrations overview: only each integration's enabled state. The
     * data an integration's own page needs (Jira mappings, GitHub repositories,
     * the project's issue types…) stays out of it, see integration().
     */
    public function integrations(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasIntegrationsAccess = $selectedProject?->hasPermission($user, PermissionEnum::INTEGRATIONS_VIEW) ?? false;
        $canUpdateIntegrations = $hasIntegrationsAccess
            && $selectedProject->hasPermission($user, PermissionEnum::INTEGRATIONS_UPDATE);

        return Inertia::render('Settings/Integrations', [
            ...$this->projectScope($projects, $selectedProject),
            'integrationStatuses' => $hasIntegrationsAccess
                ? [
                    ...$this->projectIntegrationService->getStatuses($selectedProject),
                    'github' => $this->githubIntegrationService->isConnected($selectedProject),
                ]
                : [],
            'hasIntegrationsAccess' => $hasIntegrationsAccess,
            'canUpdateIntegrations' => $canUpdateIntegrations,
        ]);
    }

    /** One integration's own page: its settings and nothing of the other integrations. */
    public function integration(Request $request, string $integration): Response
    {
        abort_unless(in_array($integration, ProjectIntegrationService::CATALOG_INTEGRATIONS, true), 404);

        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasIntegrationsAccess = $selectedProject?->hasPermission($user, PermissionEnum::INTEGRATIONS_VIEW) ?? false;
        $canUpdateIntegrations = $hasIntegrationsAccess
            && $selectedProject->hasPermission($user, PermissionEnum::INTEGRATIONS_UPDATE);
        $isGithub = $integration === 'github';
        $isJira = $integration === 'jira';
        $settings = $hasIntegrationsAccess
            ? $this->projectIntegrationService->getIntegrationSettings($selectedProject, $integration)
            : null;
        // GitHub's state comes from one read of the connect status, so the
        // enabled flag and the status in the same response cannot disagree
        // (reading it syncs a pending installation from the relay).
        $githubStatus = $isGithub && $hasIntegrationsAccess
            ? $this->githubIntegrationService->getConnectStatus($selectedProject)
            : null;

        return Inertia::render('Settings/IntegrationDetail', [
            ...$this->projectScope($projects, $selectedProject),
            'integrationId' => $integration,
            'integrationEnabled' => $isGithub
                ? ($githubStatus['status'] ?? null) === 'connected'
                : (bool) ($settings['enabled'] ?? false),
            'integrationSettings' => $settings === null ? null : $this->mapIntegrationSettings([$integration => $settings], $canUpdateIntegrations)[$integration],
            'hasIntegrationsAccess' => $hasIntegrationsAccess,
            'canUpdateIntegrations' => $canUpdateIntegrations,
            'jiraSettings' => $isJira && $canUpdateIntegrations
                ? $this->jiraIntegrationService->getSettingsExtras($selectedProject)
                : null,
            // Deliberately separate from jiraSettings above: the frontend
            // polls just this prop while an import is running (see
            // JiraIntegrationService::getImportProgress()'s docblock for
            // why it must not also re-fetch Jira's live mapping metadata).
            'jiraImportProgress' => $isJira && $canUpdateIntegrations
                ? $this->jiraIntegrationService->getImportProgress($selectedProject)
                : null,
            // Gated on view access (not update) since a read-only viewer is
            // still allowed to see which repository is connected.
            'githubConnectStatus' => $githubStatus,
            // Only the import mapping UI reads these, and that is gated on
            // being able to change the integration in the first place.
            'issueTypes' => $isJira && $canUpdateIntegrations
                ? $this->issueTypeService->getIssueTypes($selectedProject)
                : [],
            'labels' => $isJira && $canUpdateIntegrations
                ? $this->mapLabels($this->labelService->getLabels($selectedProject))
                : [],
            // The priority mapping lands Jira priorities on the project's own.
            'priorities' => $isJira && $canUpdateIntegrations
                ? $this->priorityOptions($selectedProject, $user)
                : [],
        ]);
    }

    public function automation(Request $request): Response
    {
        $user = $request->user();
        $projects = $this->projects($request);
        $selectedProject = $this->resolveSelectedProject($projects, $request->query('project'));

        $hasAutomationAccess = $selectedProject?->hasPermission($user, PermissionEnum::AUTOMATION_VIEW) ?? false;
        $canUpdateAutomation = $hasAutomationAccess
            && $selectedProject->hasPermission($user, PermissionEnum::AUTOMATION_UPDATE);

        return Inertia::render('Settings/Automation', [
            ...$this->projectScope($projects, $selectedProject),
            'automationRules' => $hasAutomationAccess
                ? $this->mapAutomationRules($this->automationRuleService->getForProject($selectedProject))
                : [],
            'triggerTypes' => $this->mapAutomationTriggerTypes(),
            'actionTypes' => $this->mapAutomationActionTypes(),
            // The change-status action and the status conditions pick one of
            // the project's own workflow statuses.
            'issueTypes' => $hasAutomationAccess
                ? $this->issueTypeService->getIssueTypes($selectedProject)
                : [],
            // The change-priority action picks one of the project's priorities.
            'priorities' => $hasAutomationAccess
                ? $this->priorityOptions($selectedProject, $user)
                : [],
            'hasAutomationAccess' => $hasAutomationAccess,
            'canUpdateAutomation' => $canUpdateAutomation,
        ]);
    }

    private function mapAutomationRules(EloquentCollection $rules): array
    {
        return $rules->map(fn (AutomationRule $rule) => [
            'id' => $rule->id,
            'name' => $rule->name,
            'triggerType' => $rule->trigger_type,
            'conditions' => $rule->conditions ?? [],
            'enabled' => $rule->enabled,
            'actions' => $rule->actions->map(fn (AutomationAction $action) => [
                'id' => $action->id,
                'type' => $action->type,
                'params' => $action->params ?? [],
            ])->values(),
        ])->values()->all();
    }

    private function mapAutomationTriggerTypes(): array
    {
        return array_map(
            fn (AutomationTriggerType $trigger) => ['value' => $trigger->value, 'label' => $trigger->label()],
            AutomationTriggerType::cases(),
        );
    }

    private function mapAutomationActionTypes(): array
    {
        return array_map(
            fn (AutomationActionType $action) => ['value' => $action->value, 'label' => $action->label()],
            AutomationActionType::cases(),
        );
    }

    private function projects(Request $request): Collection
    {
        return $this->projectService->getAllForUser($request->user()->id);
    }

    /**
     * Props every project-scoped tab needs for its project switcher.
     */
    private function projectScope(Collection $projects, ?Project $selectedProject): array
    {
        return [
            'projects' => $projects,
            'memberProjects' => $projects->map(fn (Project $project) => [
                'id' => $project->id,
                'name' => $project->name,
                'color' => $project->color,
            ])->values(),
            'selectedProjectId' => $selectedProject?->id,
        ];
    }

    /** The project's priorities as picker options, or none without the priorities.view permission. */
    private function priorityOptions(?Project $project, User $user): array
    {
        return $this->can($project, $user, PermissionEnum::PRIORITIES_VIEW)
            ? $this->priorityService->getPriorities($project)->map->toOption()->values()->all()
            : [];
    }

    private function can(?Project $project, User $user, PermissionEnum $permission): bool
    {
        return $project?->hasPermission($user, $permission) ?? false;
    }

    private function hasRolesAccess(?Project $project, User $user): bool
    {
        return ($project?->hasPermission($user, PermissionEnum::SETTINGS_VIEW) ?? false)
            && $project->hasPermission($user, PermissionEnum::ROLES_VIEW);
    }

    private function resolveSelectedProject(Collection $projects, ?string $projectId): ?Project
    {
        if ($projectId && $project = $projects->firstWhere('id', (int) $projectId)) {
            return $project;
        }

        return $projects->first();
    }

    private function mapMembers(Collection $members): array
    {
        return $members->map(fn ($member) => [
            'id' => $member->id,
            'name' => $member->name,
            'email' => $member->email,
            'avatar' => $member->avatar,
            'role' => $member->pivot->roles->firstWhere('is_system', true)?->role,
            'joinedAt' => $member->pivot->created_at,
            'roleIds' => $member->pivot->roles->pluck('id')->values()->all(),
        ])->values()->all();
    }

    private function mapInvitations(Collection $invitations): array
    {
        return $invitations->map(fn ($invitation) => [
            'id' => $invitation->id,
            'email' => $invitation->email,
            'role' => $invitation->tier()->value,
            'roleIds' => $invitation->customRoleIds(),
            'invitedByName' => $invitation->invitedBy?->name,
            'expiresAt' => $invitation->expires_at,
        ])->values()->all();
    }

    private function mapRoles(Collection $roles): array
    {
        return $roles->map(fn (Role $role) => [
            'id' => $role->id,
            'name' => $role->name,
            'slug' => $role->slug,
            'type' => $role->role,
            'isSystem' => $role->is_system,
            'memberCount' => $role->members->count(),
            'permissionIds' => $role->permissions->pluck('id')->values()->all(),
        ])->values()->all();
    }

    private function mapPermissions(Collection $permissions): array
    {
        return $permissions->map(fn (PermissionModel $permission) => [
            'id' => $permission->id,
            'key' => $permission->key,
            'group' => $permission->group,
        ])->values()->all();
    }

    private function mapLabels(Collection $labels): array
    {
        return $labels->map(fn (Label $label) => [
            'id' => $label->id,
            'name' => $label->name,
            'color' => $label->color,
            'description' => $label->description,
            'isSystem' => $label->is_system,
        ])->values()->all();
    }

    /**
     * The webhook URL is a bearer secret — only expose the decrypted value to
     * someone who can actually change it. Everyone else just learns whether
     * one is configured, which is enough to render the settings UI.
     */
    private function mapIntegrationSettings(array $settings, bool $canUpdateIntegrations): array
    {
        return array_map(fn (array $integration) => [
            'enabled' => $integration['enabled'],
            'hasWebhookUrl' => $integration['webhookUrl'] !== null,
            'webhookUrl' => $canUpdateIntegrations ? $integration['webhookUrl'] : null,
            'options' => $integration['options'],
        ], $settings);
    }
}

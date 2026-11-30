<?php

use App\Http\Controllers\AttachmentController;
use App\Http\Controllers\AutomationController;
use App\Http\Controllers\CommandPaletteController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DashboardLayoutController;
use App\Http\Controllers\DashboardSavedLayoutController;
use App\Http\Controllers\DeveloperPortalController;
use App\Http\Controllers\ExportController;
use App\Http\Controllers\GithubDevelopmentController;
use App\Http\Controllers\GithubIntegrationController;
use App\Http\Controllers\ImportController;
use App\Http\Controllers\IssueController;
use App\Http\Controllers\IssueGithubDevelopmentController;
use App\Http\Controllers\IssueTypeController;
use App\Http\Controllers\IssueTypeFieldController;
use App\Http\Controllers\IssueTypeTemplateController;
use App\Http\Controllers\JiraIntegrationController;
use App\Http\Controllers\LabelController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PriorityController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ProjectIntegrationController;
use App\Http\Controllers\ProjectInvitationController;
use App\Http\Controllers\ProjectMemberController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SavedFilterController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WorkflowController;
use Illuminate\Support\Facades\Route;

Route::post('/locale/{locale}', function (string $locale) {
    if (in_array($locale, ['en', 'pl'])) {
        Session::put('locale', $locale);
    }

    return Redirect::back();
})->name('locale.update');

Route::middleware('auth')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    Route::put('/dashboard/layout', [DashboardLayoutController::class, 'update'])->name('dashboard.layout.update');
    Route::delete('/dashboard/layout', [DashboardLayoutController::class, 'destroy'])->name('dashboard.layout.destroy');
    Route::post('/dashboard/saved-layouts', [DashboardSavedLayoutController::class, 'store'])->name('dashboard.saved-layouts.store');
    Route::patch('/dashboard/saved-layouts/{savedLayout}', [DashboardSavedLayoutController::class, 'update'])->name('dashboard.saved-layouts.update');
    Route::delete('/dashboard/saved-layouts/{savedLayout}', [DashboardSavedLayoutController::class, 'destroy'])->name('dashboard.saved-layouts.destroy');
    Route::get('/command-palette/search', [CommandPaletteController::class, 'search'])->middleware('throttle:command-palette')->name('command-palette.search');
    Route::get('/users/{user}/preview', [UserController::class, 'preview'])->name('users.preview');
    Route::get('/projects/{project}/issue-search', [IssueController::class, 'search'])->name('projects.issues.search');
    Route::get('/projects/{project}/issues/{issue}/preview', [IssueController::class, 'preview'])->name('projects.issues.preview');
    Route::get('/projects/{project}/issues/{issue}', [IssueController::class, 'show'])->name('issues.show');
    Route::delete('/issues/bulk-destroy', [IssueController::class, 'bulkDestroy'])->name('issues.bulk-destroy');
    Route::prefix('/projects/{project}/development')->middleware('throttle:120,1')->name('projects.development.')->group(function () {
        Route::post('/refresh', [GithubDevelopmentController::class, 'refresh'])->name('refresh');
        Route::get('/pull-requests', [GithubDevelopmentController::class, 'pullRequests'])->name('pull-requests.index');
        Route::get('/pull-requests/{number}', [GithubDevelopmentController::class, 'pullRequest'])->whereNumber('number')->name('pull-requests.show');
        Route::post('/pull-requests/{number}/state', [GithubDevelopmentController::class, 'setPullRequestState'])->whereNumber('number')->name('pull-requests.state');
        Route::post('/pull-requests/{number}/merge', [GithubDevelopmentController::class, 'mergePullRequest'])->whereNumber('number')->name('pull-requests.merge');
        Route::post('/pull-requests/{number}/issues', [GithubDevelopmentController::class, 'linkIssue'])->whereNumber('number')->name('pull-requests.issues.store');
        Route::delete('/pull-requests/{number}/issues/{issue}', [GithubDevelopmentController::class, 'unlinkIssue'])->whereNumber(['number', 'issue'])->name('pull-requests.issues.destroy');
        Route::get('/github-issues', [GithubDevelopmentController::class, 'githubIssues'])->name('github-issues.index');
        Route::get('/commits', [GithubDevelopmentController::class, 'commits'])->name('commits.index');
        Route::get('/branches', [GithubDevelopmentController::class, 'branches'])->name('branches.index');
        Route::post('/branches', [GithubDevelopmentController::class, 'createBranch'])->name('branches.store');
        Route::get('/checks-batch', [GithubDevelopmentController::class, 'checksBatch'])->name('checks.batch');
        Route::get('/checks', [GithubDevelopmentController::class, 'checks'])->name('checks.show');
        Route::get('/issues', [GithubDevelopmentController::class, 'searchIssues'])->name('issues.search');
        Route::get('/insights', [GithubDevelopmentController::class, 'insights'])->name('insights.show');
    });
    Route::post('/issues/{issue}/github/branches', [IssueGithubDevelopmentController::class, 'createBranch'])->name('issues.github.branches.store');
    Route::post('/issues/{issue}/github/pull-requests', [IssueGithubDevelopmentController::class, 'createPullRequest'])->name('issues.github.pull-requests.store');
    Route::post('/issues/{issue}/comments', [CommentController::class, 'store'])->name('comments.store');
    Route::patch('/comments/{comment}', [CommentController::class, 'update'])->name('comments.update');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
    Route::patch('/issues/{issue}', [IssueController::class, 'update'])->name('issues.update');
    Route::delete('/issues/{issue}', [IssueController::class, 'destroy'])->name('issues.destroy');
    Route::post('/issues', [IssueController::class, 'store'])->name('issues.store');
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('projects.show');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
    Route::patch('/projects/{project}/columns', [ProjectController::class, 'updateColumns'])->name('projects.columns.update');
    Route::patch('/projects/{project}/details', [ProjectController::class, 'updateDetails'])->name('projects.details.update');
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');
    Route::patch('/projects/{project}/members/{user}', [ProjectMemberController::class, 'updateRole'])->name('projects.members.update-role');
    Route::delete('/projects/{project}/members/{user}', [ProjectMemberController::class, 'destroy'])->name('projects.members.destroy');
    Route::patch('/projects/{project}/members/{user}/roles', [ProjectMemberController::class, 'syncRoles'])->name('projects.members.roles.update');
    Route::patch('/projects/{project}/transfer-ownership', [ProjectMemberController::class, 'transferOwnership'])->name('projects.transfer-ownership');
    Route::post('/projects/{project}/roles', [RoleController::class, 'store'])->name('projects.roles.store');
    Route::patch('/projects/{project}/roles/{role}', [RoleController::class, 'update'])->name('projects.roles.update');
    Route::patch('/projects/{project}/roles/{role}/permissions', [RoleController::class, 'syncPermissions'])->name('projects.roles.permissions.update');
    Route::delete('/projects/{project}/roles/{role}', [RoleController::class, 'destroy'])->name('projects.roles.destroy');
    Route::post('/projects/{project}/attachments', [AttachmentController::class, 'store'])->name('projects.attachments.store');
    Route::get('/projects/{project}/attachments/{attachment}', [AttachmentController::class, 'show'])->name('projects.attachments.show');
    Route::post('/projects/{project}/labels', [LabelController::class, 'store'])->name('projects.labels.store');
    Route::patch('/projects/{project}/labels/{label}', [LabelController::class, 'update'])->name('projects.labels.update');
    Route::delete('/projects/{project}/labels/{label}', [LabelController::class, 'destroy'])->name('projects.labels.destroy');
    Route::post('/projects/{project}/priorities', [PriorityController::class, 'store'])->name('projects.priorities.store');
    Route::patch('/projects/{project}/priorities/order', [PriorityController::class, 'reorder'])->name('projects.priorities.reorder');
    Route::patch('/projects/{project}/priorities/{priority}', [PriorityController::class, 'update'])->name('projects.priorities.update');
    Route::delete('/projects/{project}/priorities/{priority}', [PriorityController::class, 'destroy'])->name('projects.priorities.destroy');
    Route::post('/projects/{project}/issue-types', [IssueTypeController::class, 'store'])->name('projects.issue-types.store');
    Route::patch('/projects/{project}/issue-types/{issueType}', [IssueTypeController::class, 'update'])->name('projects.issue-types.update');
    Route::delete('/projects/{project}/issue-types/{issueType}', [IssueTypeController::class, 'destroy'])->name('projects.issue-types.destroy');
    Route::post('/projects/{project}/automation-rules', [AutomationController::class, 'store'])->name('projects.automation-rules.store');
    Route::patch('/projects/{project}/automation-rules/{automationRule}', [AutomationController::class, 'update'])->name('projects.automation-rules.update');
    Route::delete('/projects/{project}/automation-rules/{automationRule}', [AutomationController::class, 'destroy'])->name('projects.automation-rules.destroy');
    Route::patch('/projects/{project}/issue-types/{issueType}/allowed-children', [IssueTypeController::class, 'updateAllowedChildren'])->name('projects.issue-types.allowed-children.update');
    Route::post('/projects/{project}/issue-types/{issueType}/statuses', [WorkflowController::class, 'storeStatus'])->name('projects.issue-types.statuses.store');
    Route::patch('/projects/{project}/issue-types/{issueType}/statuses/reorder', [WorkflowController::class, 'reorderStatuses'])->name('projects.issue-types.statuses.reorder');
    Route::patch('/projects/{project}/issue-types/{issueType}/statuses/{status}', [WorkflowController::class, 'updateStatus'])->name('projects.issue-types.statuses.update');
    Route::patch('/projects/{project}/issue-types/{issueType}/statuses/{status}/initial', [WorkflowController::class, 'makeStatusInitial'])->name('projects.issue-types.statuses.initial');
    Route::delete('/projects/{project}/issue-types/{issueType}/statuses/{status}', [WorkflowController::class, 'destroyStatus'])->name('projects.issue-types.statuses.destroy');
    Route::post('/projects/{project}/issue-types/{issueType}/transitions', [WorkflowController::class, 'storeTransition'])->name('projects.issue-types.transitions.store');
    Route::delete('/projects/{project}/issue-types/{issueType}/transitions/{transition}', [WorkflowController::class, 'destroyTransition'])->name('projects.issue-types.transitions.destroy');
    Route::post('/projects/{project}/issue-types/{issueType}/templates', [IssueTypeTemplateController::class, 'store'])->name('projects.issue-types.templates.store');
    Route::patch('/projects/{project}/issue-types/{issueType}/templates/{template}', [IssueTypeTemplateController::class, 'update'])->name('projects.issue-types.templates.update');
    Route::delete('/projects/{project}/issue-types/{issueType}/templates/{template}', [IssueTypeTemplateController::class, 'destroy'])->name('projects.issue-types.templates.destroy');
    Route::post('/projects/{project}/issue-types/{issueType}/fields', [IssueTypeFieldController::class, 'store'])->name('projects.issue-types.fields.store');
    Route::patch('/projects/{project}/issue-types/{issueType}/fields/{field}', [IssueTypeFieldController::class, 'update'])->name('projects.issue-types.fields.update');
    Route::delete('/projects/{project}/issue-types/{issueType}/fields/{field}', [IssueTypeFieldController::class, 'destroy'])->name('projects.issue-types.fields.destroy');
    Route::patch('/projects/{project}/integrations/{integration}', [ProjectIntegrationController::class, 'update'])->name('projects.integrations.update');
    Route::patch('/projects/{project}/integrations/{integration}/settings', [ProjectIntegrationController::class, 'updateSettings'])->name('projects.integrations.settings.update');
    Route::post('/projects/{project}/integrations/jira/connect', [JiraIntegrationController::class, 'connect'])->name('projects.integrations.jira.connect');
    Route::put('/projects/{project}/integrations/jira/mappings', [JiraIntegrationController::class, 'updateMappings'])->name('projects.integrations.jira.mappings.update');
    Route::post('/projects/{project}/integrations/jira/import', [JiraIntegrationController::class, 'import'])->name('projects.integrations.jira.import');
    Route::post('/projects/{project}/integrations/github/connect', [GithubIntegrationController::class, 'connect'])->name('projects.integrations.github.connect');
    Route::post('/projects/{project}/integrations/github/disconnect', [GithubIntegrationController::class, 'disconnect'])->name('projects.integrations.github.disconnect');
    Route::post('/projects/{project}/integrations/github/retry', [GithubIntegrationController::class, 'retry'])->name('projects.integrations.github.retry');
    Route::post('/projects/{project}/integrations/github/repositories/sync', [GithubIntegrationController::class, 'syncRepositories'])->name('projects.integrations.github.repositories.sync');
    Route::get('/projects/{project}/integrations/github/repositories/available', [GithubIntegrationController::class, 'availableRepositories'])->name('projects.integrations.github.repositories.available');
    Route::post('/projects/{project}/integrations/github/repositories', [GithubIntegrationController::class, 'addRepository'])->name('projects.integrations.github.repositories.store');
    Route::delete('/projects/{project}/integrations/github/repositories/{repositoryId}', [GithubIntegrationController::class, 'removeRepository'])->name('projects.integrations.github.repositories.destroy');
    Route::post('/projects/{project}/invitations', [ProjectInvitationController::class, 'store'])->name('projects.invitations.store');
    Route::delete('/projects/{project}/invitations/{invitation}', [ProjectInvitationController::class, 'destroy'])->name('projects.invitations.destroy');
    Route::post('/invitations/accept', [ProjectInvitationController::class, 'acceptManual'])->name('invitations.accept-manual');
    Route::post('/saved-filters', [SavedFilterController::class, 'store'])->name('saved-filters.store');
    Route::delete('/saved-filters/{savedFilter}', [SavedFilterController::class, 'destroy'])->name('saved-filters.destroy');
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::post('/notifications/mark-all-read', [NotificationController::class, 'markAllAsRead'])->name('notifications.mark-all-read');
    Route::post('/notifications/bulk-read', [NotificationController::class, 'bulkMarkAsRead'])->name('notifications.bulk-read');
    Route::post('/notifications/bulk-delete', [NotificationController::class, 'bulkDestroy'])->name('notifications.bulk-destroy');
    Route::delete('/notifications/read', [NotificationController::class, 'destroyRead'])->name('notifications.destroy-read');
    Route::delete('/notifications/{notification}', [NotificationController::class, 'destroy'])->name('notifications.destroy');
    Route::post('/notifications/{notification}', [NotificationController::class, 'update'])->name('notifications.update');
    Route::post('/onboarding/complete', [UserController::class, 'completeOnboarding'])->name('onboarding.complete');
    Route::post('/onboarding/project/complete', [UserController::class, 'completeProjectOnboarding'])->name('onboarding.project.complete');
    // Data exports are downloads, not pages: plain GETs that stream a file.
    Route::get('/export/{dataset}', [ExportController::class, 'show'])
        ->middleware('throttle:30,1')
        ->name('export.show');
    Route::post('/import/issues/preview', [ImportController::class, 'preview'])
        ->middleware('throttle:30,1')
        ->name('import.issues.preview');
    Route::post('/import/issues', [ImportController::class, 'store'])
        ->middleware('throttle:10,1')
        ->name('import.issues.store');
    // Each settings tab is its own page so a request only loads that tab's
    // data; `/settings` itself just lands on the default tab.
    Route::get('/settings', fn () => redirect()->route('settings.preferences'))->name('settings');
    Route::get('/settings/preferences', [SettingsController::class, 'preferences'])->name('settings.preferences');
    Route::get('/settings/profile', [SettingsController::class, 'profile'])->name('settings.profile');
    Route::get('/settings/notifications', [SettingsController::class, 'notifications'])->name('settings.notifications');
    Route::get('/settings/security-access', [SettingsController::class, 'securityAccess'])->name('settings.security-access');
    Route::get('/settings/export', [SettingsController::class, 'export'])->name('settings.export');
    Route::get('/settings/labels', [SettingsController::class, 'labels'])->name('settings.labels');
    Route::get('/settings/priorities', [SettingsController::class, 'priorities'])->name('settings.priorities');
    Route::get('/settings/issue-types', [SettingsController::class, 'issueTypes'])->name('settings.issue-types');
    Route::get('/settings/members', [SettingsController::class, 'members'])->name('settings.members');
    Route::get('/settings/roles-management', [SettingsController::class, 'rolesManagement'])->name('settings.roles-management');
    Route::get('/settings/integrations', [SettingsController::class, 'integrations'])->name('settings.integrations');
    // One page per integration, so the overview only carries the catalog state
    // and a request loads just the data of the integration being opened.
    Route::get('/settings/integrations/{integration}', [SettingsController::class, 'integration'])
        ->where('integration', '[a-z0-9-]+')
        ->name('settings.integrations.show');
    Route::get('/settings/automation', [SettingsController::class, 'automation'])->name('settings.automation');
    // Instance-wide diagnostics: 404 unless APP_ENV=local, 403 without developer.portal.view.
    Route::get('/settings/dev-portal', [SettingsController::class, 'developerPortal'])
        ->middleware('developer-portal')
        ->name('settings.dev-portal');
    Route::get('/settings/dev-portal/containers/{container}/logs', [DeveloperPortalController::class, 'containerLogs'])
        ->middleware(['developer-portal', 'throttle:120,1'])
        ->where('container', '[a-f0-9]{12,64}')
        ->name('settings.dev-portal.logs');
});

Route::get('/invitations/{token}', [ProjectInvitationController::class, 'accept'])->name('invitations.accept');

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
    ]);
});

require __DIR__.'/auth.php';
require __DIR__.'/account.php';

// An unmatched URL never enters the `web` middleware group on its own, so the
// 404 page would render without the shared Inertia props (`auth`, ...) the
// layout reads. A fallback route puts the request through the group first;
// the exception handler in bootstrap/app.php then renders Errors/NotFound.
Route::fallback(fn () => abort(404));

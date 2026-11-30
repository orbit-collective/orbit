<?php

namespace App\Repositories;

use App\Models\ActivityLog;
use App\Models\Comment;
use App\Models\Issue;
use App\Models\Project;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\LazyCollection;

/**
 * The queries behind data exports. Every method returns a lazy, id-ordered
 * stream so a large history is read in small chunks instead of one array.
 */
class ExportRepository
{
    private const int CHUNK = 500;

    /**
     * Activity entries: the user's own across every project, or everything
     * logged in one project.
     *
     * @return LazyCollection<int, ActivityLog>
     */
    public function activity(User $user, ?Project $project, ?Carbon $from, ?Carbon $to): LazyCollection
    {
        return ActivityLog::query()
            ->with(['user:id,name', 'project:id,name', 'issue:id,number'])
            ->when($project, fn ($query) => $query->where('project_id', $project->id))
            ->when(! $project, fn ($query) => $query->where('user_id', $user->id))
            ->when($from, fn ($query) => $query->where('created_at', '>=', $from))
            ->when($to, fn ($query) => $query->where('created_at', '<=', $to))
            ->lazyById(self::CHUNK);
    }

    public function countActivity(User $user): int
    {
        return ActivityLog::query()->where('user_id', $user->id)->count();
    }

    /**
     * Issues of the given projects: every one of them when a single project
     * is exported, otherwise only those the user created or is assigned to.
     *
     * @param  list<int>  $projectIds
     * @return LazyCollection<int, Issue>
     */
    public function issues(User $user, array $projectIds, bool $onlyMine): LazyCollection
    {
        return $this->issuesQuery($user, $projectIds, $onlyMine)
            ->with([
                'project:id,name',
                'issueType:id,name',
                'workflowStatus:id,name,category',
                'creator:id,name',
                'assignee:id,name',
                'parent:id,number',
                'labels',
            ])
            ->lazyById(self::CHUNK);
    }

    /** @param  list<int>  $projectIds */
    public function countIssues(User $user, array $projectIds, bool $onlyMine = true): int
    {
        return $this->issuesQuery($user, $projectIds, $onlyMine)->count();
    }

    /**
     * The user's own comments on issues they can still see.
     *
     * @param  list<int>  $projectIds
     * @return LazyCollection<int, Comment>
     */
    public function comments(User $user, array $projectIds): LazyCollection
    {
        return $this->commentsQuery($user, $projectIds)
            ->with(['issue:id,number,project_id', 'issue.project:id,name'])
            ->lazyById(self::CHUNK);
    }

    /** @param  list<int>  $projectIds */
    public function countComments(User $user, array $projectIds): int
    {
        return $this->commentsQuery($user, $projectIds)->count();
    }

    private function issuesQuery(User $user, array $projectIds, bool $onlyMine)
    {
        return Issue::query()
            ->whereIn('project_id', $projectIds)
            ->when($onlyMine, fn ($query) => $query->where(
                fn ($inner) => $inner->where('user_id', $user->id)->orWhere('assignee_id', $user->id),
            ));
    }

    private function commentsQuery(User $user, array $projectIds)
    {
        return Comment::query()
            ->where('user_id', $user->id)
            ->whereHas('issue', fn ($query) => $query->whereIn('project_id', $projectIds));
    }
}

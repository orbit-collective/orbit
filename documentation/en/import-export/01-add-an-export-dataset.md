# Add an export dataset

Worked example: a `notifications` dataset.

## Step 1 — Query it

File: `app/Repositories/ExportRepository.php`

```php
public function notifications(User $user): LazyCollection
{
    return Notification::query()->where('user_id', $user->id)->lazyById(self::CHUNK);
}
```

Queries stay in the repository and return a `LazyCollection` so the stream is
chunked. Eager-load whatever the rows read.

## Step 2 — Map it to rows

File: `app/Services/Export/ExportService.php`

1. Add the name to `DATASETS` (the order is the order of the full account
   export) and a `NOTIFICATION_COLUMNS` constant (the CSV header and column
   order).
2. Add a `notificationRows(User $user)` method that maps each model to a flat
   array keyed by those columns. Lists (like `labels`) are allowed: JSON keeps
   them, CSV joins them with `; `.
3. Add the `'notifications' => [self::NOTIFICATION_COLUMNS, $this->notificationRows($user)]`
   arm to `table()`.

Never export anything the person could not see in the app, and never secrets
(password, tokens): map columns explicitly instead of `toArray()`.

If the dataset can be scoped to a project, add its name to the list in
`scopedProject()` and the permission to check there.

## Step 3 — Show it on the tab

File: `resources/js/Components/Organisms/AccountSettingsContent/AccountSettingsExportTab.tsx`

Add `const notifications = useDataset('notifications')` and a `DataExportRow`
in the list (copy the Comments row). Add `'notifications'` to `ExportDataset`
in `resources/js/types/DataTransfer.ts`, a count to `ExportService::counts()`
and `ExportCounts` when the row shows one, and the row's texts to
`lang/en/account_settings.php` and `lang/pl/account_settings.php` (`export.*`).

## Tests

- `tests/Feature/ExportTest.php` — the CSV/JSON content, that other people's
  rows are absent, and the project-scope refusal.
- `AccountSettingsExportTab.test.tsx` — the new row downloads the right URL.

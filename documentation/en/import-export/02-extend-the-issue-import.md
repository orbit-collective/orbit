# Extend the issue import

`IssueFileImportService` reads a CSV or JSON file into one project.

## The contract

- A row fails only for a missing/oversized title or a bad date (or end before
  start). Everything Orbit does not know — type, status, priority, label,
  assignee — is dropped with a **warning** and the issue lands on the
  project's defaults.
- `preview()` and `import()` both run `analyse()`, so what was previewed is
  exactly what is created. Rows are created with `IssueService::importIssue()`
  (no per-issue notifications, an "Imported task" activity entry each).
- Limits: 1000 rows (`MAX_ROWS`, the rest is flagged `truncated`), 5 MB
  (`ImportController`), `csv`/`txt`/`json` files.

## Accept another column

File: `app/Services/Import/IssueFileImportService.php`

1. Add the field and its header aliases to `ALIASES`.
2. Resolve it in `analyseRow()`: add to `$data` when valid, push a string to
   `$warnings` (unknown value) or `$errors` (unusable row) otherwise.
3. Show it in the preview if it matters: add it to `preview` in the row result
   and `ImportPreviewRow` (`types/DataTransfer.ts`), then a column in
   `IssueImportPanel`.
4. Add the header to `ISSUE_IMPORT_TEMPLATE` (`utils/dataTransfer.ts`) and to
   `ExportService::ISSUE_COLUMNS` if the export should write it too.

Lookups against project data (types, labels, priorities, members) belong in
`context()`, read once per file rather than per row.

## Accept another file shape

`read()` decides CSV or JSON; `readJson()` accepts a plain list, `{data: [...]}`
and `{datasets: {issues: [...]}}`. Another source format (a tracker's own
export) is a new `readX()` returning the same list of records, with its keys
mapped onto the aliases. Parents (`parent_number`) are deliberately not
imported: hierarchy rules need the type's allowed children.

## Tests

`tests/Feature/IssueFileImportTest.php` — one case per rule (preview writes
nothing, warnings vs errors, aliases, JSON shapes, permission, limits).

# Import & Export

The **Import & Export** settings tab (`/settings/export`, Account section)
lets a person download their data and import issues from a file. Exports are
also offered as an **Export** button on the two activity feeds (the dashboard's
"Recent Work Activity" and a project's Activity view).

## Guides

1. **[Add an export dataset](./01-add-an-export-dataset.md)** — one method in
   `ExportService`, a column list, a row on the tab.
2. **[Extend the issue import](./02-extend-the-issue-import.md)** — a new
   column, a new accepted file shape, the preview/import contract.

## The architecture in one paragraph

Exports are plain `GET /export/{dataset}?format=csv|json&project=&from=&to=`
downloads (`ExportController` → `ExportService` → `ExportRepository`). A dataset
is a name plus a lazy stream of flat rows (`lazyById`, so a long history never
sits in memory); `CsvWriter` and the JSON writer only see rows, and the CSV is
UTF-8 with a byte order mark, with cells that start like a formula prefixed by
an apostrophe. `account` is every dataset in one JSON document. Everything is
limited to what the person can already see: a project scope is checked with
`Project::hasPermission()` (`issues.view` for issues, `projects.view` for
activity), the default scope is "mine", and comments are only the user's own on
issues of projects they can read. Imports are `POST /import/issues/preview`
(writes nothing) and `POST /import/issues`, both multipart with `file` (csv,
txt or json, 5 MB) and `project_id`; `IssueFileImportService` analyses the file
the same way for both, so the preview and the result cannot disagree. Both
route families answer JSON errors (`shouldRenderJsonWhen` in
`bootstrap/app.php`) because the tab calls them with axios. The frontend is
`AccountSettingsExportTab` (rows: `DataExportRow`, `ChoiceChips`),
`IssueImportPanel` (state in `useIssueImport`), `ActivityExportButton`, and
`useExportDownload` (axios blob → `saveBlob`, with a toast on refusal).

<?php

declare(strict_types=1);

return [
    'title' => 'What the file should look like',
    'required' => 'Required',
    'optional' => 'Optional',
    'hint' => 'Hover a column to see what it does. The first row of your file must hold these names; the order does not matter and unknown columns are ignored.',
    'col_title' => 'The name of the issue, up to 255 characters. A row without one cannot be imported.',
    'col_description' => 'The longer text of the issue. Markdown is allowed.',
    'col_type' => 'The issue type, like Task or Bug. A type the project does not have becomes its default type.',
    'col_status' => 'A status of that type\'s workflow, or one of todo, in_progress, done. Anything else starts at the first status.',
    'col_priority' => 'A priority of the project, like High. An unknown one becomes the project default.',
    'col_labels' => 'Names of labels the project already has, separated by ; or a comma. Unknown labels are skipped.',
    'col_assignee' => 'The name or email of a project member. Anyone else leaves the issue unassigned.',
    'col_start_date' => 'When work starts, like 2026-01-05.',
    'col_end_date' => 'The deadline, like 2026-01-12. It cannot be before the start date.',
    'scroll_left' => 'Scroll columns left',
    'scroll_right' => 'Scroll columns right',
];

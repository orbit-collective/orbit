<?php

namespace App\Services\Export;

/**
 * Writes rows to the response body as CSV that Excel opens correctly (UTF-8
 * byte order mark) and cannot be tricked into running: a cell that starts
 * with a formula character is prefixed with an apostrophe.
 */
class CsvWriter
{
    private const array FORMULA_STARTS = ['=', '+', '-', '@', "\t", "\r"];

    /**
     * @param  list<string>  $columns
     * @param  iterable<array<string, mixed>>  $rows
     */
    public function write(array $columns, iterable $rows): void
    {
        $out = fopen('php://output', 'w');
        fwrite($out, "\xEF\xBB\xBF");
        fputcsv($out, $columns, ',', '"', '');

        foreach ($rows as $row) {
            fputcsv($out, array_map(fn (string $column) => $this->cell($row[$column] ?? null), $columns), ',', '"', '');
        }

        fclose($out);
    }

    public function cell(mixed $value): string
    {
        if (is_array($value)) {
            $value = implode('; ', array_map('strval', $value));
        }

        $text = (string) ($value ?? '');

        return $text !== '' && in_array($text[0], self::FORMULA_STARTS, true) ? "'".$text : $text;
    }
}

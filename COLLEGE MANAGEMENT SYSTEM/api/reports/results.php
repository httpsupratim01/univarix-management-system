<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin', 'Faculty']);
$rows = list_records('results');
$passed = count(array_filter($rows, fn($row) => ($row['resultStatus'] ?? '') === 'Pass'));
$grades = [];
foreach ($rows as $row) {
    $grades[$row['grade']] = ($grades[$row['grade']] ?? 0) + 1;
}
respond(true, 'Result report fetched successfully', ['total' => count($rows), 'passPercentage' => count($rows) ? round(($passed / count($rows)) * 100, 2) : 0, 'grades' => $grades]);

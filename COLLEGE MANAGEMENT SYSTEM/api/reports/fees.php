<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin']);
$rows = list_records('fees');
$total = array_sum(array_map(fn($row) => (float)($row['totalAmount'] ?? 0), $rows));
$collected = array_sum(array_map(fn($row) => (float)($row['paidAmount'] ?? 0), $rows));
respond(true, 'Fee report fetched successfully', ['totalFees' => $total, 'collectedFees' => $collected, 'pendingFees' => $total - $collected]);

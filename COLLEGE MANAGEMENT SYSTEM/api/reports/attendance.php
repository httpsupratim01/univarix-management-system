<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin', 'Faculty']);
$rows = list_records('attendance');
$present = count(array_filter($rows, fn($row) => ($row['status'] ?? '') === 'Present'));
$percentage = count($rows) ? round(($present / count($rows)) * 100, 2) : 0;
respond(true, 'Attendance report fetched successfully', ['totalClasses' => count($rows), 'present' => $present, 'absent' => count($rows) - $present, 'percentage' => $percentage]);

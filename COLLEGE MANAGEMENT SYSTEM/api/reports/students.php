<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin']);
$students = list_records('students');
$byDepartment = [];
$bySemester = [];
foreach ($students as $student) {
    $byDepartment[$student['department']] = ($byDepartment[$student['department']] ?? 0) + 1;
    $bySemester[$student['semester']] = ($bySemester[$student['semester']] ?? 0) + 1;
}
respond(true, 'Student report fetched successfully', ['total' => count($students), 'byDepartment' => $byDepartment, 'bySemester' => $bySemester]);

<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin', 'Faculty']);
$data = input();
$total = (float)($data['internalMarks'] ?? 0) + (float)($data['theoryMarks'] ?? 0) + (float)($data['practicalMarks'] ?? 0);
$grade = $total >= 90 ? 'A+' : ($total >= 80 ? 'A' : ($total >= 70 ? 'B+' : ($total >= 60 ? 'B' : ($total >= 50 ? 'C' : ($total >= 40 ? 'D' : 'F')))));
$data['totalMarks'] = $total;
$data['percentage'] = $total;
$data['grade'] = $grade;
$data['resultStatus'] = $total >= 40 ? 'Pass' : 'Fail';
respond(true, 'Result published successfully', save_record('results', $data), 201);

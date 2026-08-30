<?php
require_once __DIR__ . '/config/database.php';
cors();
require_auth();
$store = load_store();
$today = date('Y-m-d');
$attendanceToday = array_filter($store['attendance'], fn($row) => ($row['date'] ?? '') === $today);
$present = count(array_filter($attendanceToday, fn($row) => ($row['status'] ?? '') === 'Present'));
$pendingFees = array_sum(array_map(fn($row) => (float)($row['dueAmount'] ?? 0), $store['fees']));
$stats = [
    'totalStudents' => count($store['students']),
    'totalFaculty' => count($store['faculty']),
    'totalDepartments' => count($store['departments']),
    'totalCourses' => count($store['courses']),
    'totalSubjects' => count($store['subjects']),
    'todaysAttendance' => count($attendanceToday) ? round(($present / count($attendanceToday)) * 100) : 0,
    'pendingFees' => $pendingFees,
    'upcomingExams' => count(array_filter($store['exams'], fn($row) => ($row['examDate'] ?? '') >= $today))
];
$charts = [
    'enrollment' => [['month' => 'Apr', 'students' => 18], ['month' => 'May', 'students' => 24], ['month' => 'Jun', 'students' => 32], ['month' => 'Jul', 'students' => 46], ['month' => 'Aug', 'students' => 58]],
    'departments' => array_values(array_map(fn($dept) => ['name' => $dept['departmentCode'], 'students' => count(array_filter($store['students'], fn($s) => $s['department'] === $dept['departmentCode']))], $store['departments'])),
    'fees' => [['name' => 'Collected', 'value' => array_sum(array_map(fn($row) => (float)($row['paidAmount'] ?? 0), $store['fees']))], ['name' => 'Pending', 'value' => $pendingFees]],
    'grades' => [['grade' => 'A+', 'count' => 3], ['grade' => 'A', 'count' => 8], ['grade' => 'B+', 'count' => 6], ['grade' => 'B', 'count' => 4], ['grade' => 'C', 'count' => 2]]
];
$activity = [
    'New Student Registered',
    'Fee Payment Received',
    'Exam Result Published',
    'New Notice Published'
];
respond(true, 'Dashboard fetched successfully', ['stats' => $stats, 'charts' => $charts, 'activity' => $activity]);

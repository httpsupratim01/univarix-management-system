<?php
declare(strict_types=1);

const APP_SECRET = 'change-this-demo-secret-in-production';

function cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '*';
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Content-Type: application/json');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function respond(bool $success, string $message, mixed $data = null, int $status = 200): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message, 'data' => $data], JSON_PRETTY_PRINT);
    exit;
}

function input(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '{}', true);
    return is_array($data) ? $data : [];
}

function token_for(array $user): string
{
    $payload = base64_encode(json_encode([
        'id' => $user['id'],
        'email' => $user['email'],
        'role' => $user['role'],
        'name' => $user['name'],
        'exp' => time() + 86400
    ]));
    $sig = hash_hmac('sha256', $payload, APP_SECRET);
    return "$payload.$sig";
}

function current_user(): ?array
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!str_starts_with($header, 'Bearer ')) {
        return null;
    }
    [$payload, $sig] = explode('.', substr($header, 7)) + [null, null];
    if (!$payload || !$sig || !hash_equals(hash_hmac('sha256', $payload, APP_SECRET), $sig)) {
        return null;
    }
    $user = json_decode(base64_decode($payload), true);
    return is_array($user) && ($user['exp'] ?? 0) > time() ? $user : null;
}

function require_auth(array $roles = []): array
{
    $user = current_user();
    if (!$user) {
        respond(false, 'Unauthorized request', null, 401);
    }
    if ($roles && !in_array($user['role'], $roles, true)) {
        respond(false, 'Forbidden for this role', null, 403);
    }
    return $user;
}

function collection_map(): array
{
    return [
        'students' => 'studentId',
        'faculty' => 'facultyId',
        'departments' => 'departmentId',
        'courses' => 'courseId',
        'subjects' => 'subjectId',
        'attendance' => 'attendanceId',
        'timetable' => 'timetableId',
        'exams' => 'examId',
        'results' => 'resultId',
        'fees' => 'feeId',
        'assignments' => 'assignmentId',
        'materials' => 'materialId',
        'notices' => 'noticeId',
        'events' => 'eventId',
        'submissions' => 'submissionId',
        'users' => 'id'
    ];
}

function demo_store(): array
{
    $hash = fn(string $password): string => password_hash($password, PASSWORD_DEFAULT);
    return [
        'users' => [
            ['id' => 'USR001', 'name' => 'College Admin', 'email' => 'admin@college.com', 'password' => $hash('admin123'), 'role' => 'Admin', 'status' => 'Active'],
            ['id' => 'USR002', 'name' => 'Dr. Ananya Sen', 'email' => 'faculty@college.com', 'password' => $hash('faculty123'), 'role' => 'Faculty', 'status' => 'Active', 'facultyId' => 'FAC1001'],
            ['id' => 'USR003', 'name' => 'Rahul Kumar', 'email' => 'student@college.com', 'password' => $hash('student123'), 'role' => 'Student', 'status' => 'Active', 'studentId' => 'STU1001']
        ],
        'departments' => [
            ['departmentId' => 'DEP1001', 'departmentName' => 'Computer Science & Engineering', 'departmentCode' => 'CSE', 'headOfDepartment' => 'Dr. Ananya Sen', 'description' => 'Software, systems, data, and AI programs.', 'contactEmail' => 'cse@college.com', 'contactPhone' => '9876500001', 'status' => 'Active'],
            ['departmentId' => 'DEP1002', 'departmentName' => 'Electronics & Communication', 'departmentCode' => 'ECE', 'headOfDepartment' => 'Dr. Neeraj Rao', 'description' => 'Electronics, communication, embedded systems.', 'contactEmail' => 'ece@college.com', 'contactPhone' => '9876500002', 'status' => 'Active']
        ],
        'courses' => [
            ['courseId' => 'CRS1001', 'courseName' => 'B.Tech CSE', 'courseCode' => 'BTCSE', 'department' => 'CSE', 'duration' => '4 years', 'totalSemesters' => 8, 'description' => 'Undergraduate computer science engineering program.', 'status' => 'Active'],
            ['courseId' => 'CRS1002', 'courseName' => 'B.Tech ECE', 'courseCode' => 'BTECE', 'department' => 'ECE', 'duration' => '4 years', 'totalSemesters' => 8, 'description' => 'Undergraduate electronics engineering program.', 'status' => 'Active']
        ],
        'faculty' => [
            ['facultyId' => 'FAC1001', 'name' => 'Dr. Ananya Sen', 'email' => 'faculty@college.com', 'phone' => '9876501111', 'department' => 'CSE', 'designation' => 'Associate Professor', 'qualification' => 'Ph.D.', 'specialization' => 'Databases', 'joiningDate' => '2018-07-01', 'experience' => '9 years', 'status' => 'Active'],
            ['facultyId' => 'FAC1002', 'name' => 'Prof. Arjun Mehta', 'email' => 'arjun@college.com', 'phone' => '9876501112', 'department' => 'CSE', 'designation' => 'Assistant Professor', 'qualification' => 'M.Tech', 'specialization' => 'Operating Systems', 'joiningDate' => '2021-08-12', 'experience' => '5 years', 'status' => 'Active']
        ],
        'students' => [
            ['studentId' => 'STU1001', 'fullName' => 'Rahul Kumar', 'email' => 'student@college.com', 'phone' => '9876543210', 'dateOfBirth' => '2004-05-18', 'gender' => 'Male', 'address' => 'Kolkata', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'year' => 2026, 'admissionDate' => '2023-08-01', 'guardianName' => 'Suresh Kumar', 'guardianPhone' => '9876543200', 'bloodGroup' => 'B+', 'status' => 'Active'],
            ['studentId' => 'STU1002', 'fullName' => 'Priya Singh', 'email' => 'priya@college.com', 'phone' => '9876543211', 'dateOfBirth' => '2005-01-10', 'gender' => 'Female', 'address' => 'Howrah', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'year' => 2026, 'admissionDate' => '2023-08-01', 'guardianName' => 'Meera Singh', 'guardianPhone' => '9876543212', 'bloodGroup' => 'O+', 'status' => 'Active']
        ],
        'subjects' => [
            ['subjectId' => 'SUB1001', 'subjectName' => 'Database Management Systems', 'subjectCode' => 'CS601', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'credits' => 4, 'faculty' => 'Dr. Ananya Sen', 'description' => 'Relational design, queries, transactions.', 'status' => 'Active'],
            ['subjectId' => 'SUB1002', 'subjectName' => 'Operating Systems', 'subjectCode' => 'CS602', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'credits' => 4, 'faculty' => 'Prof. Arjun Mehta', 'description' => 'Processes, memory, file systems.', 'status' => 'Active']
        ],
        'attendance' => [
            ['attendanceId' => 'ATT1001', 'studentId' => 'STU1001', 'studentName' => 'Rahul Kumar', 'subjectId' => 'SUB1001', 'subject' => 'DBMS', 'facultyId' => 'FAC1001', 'date' => '2026-08-28', 'status' => 'Present', 'course' => 'B.Tech CSE', 'semester' => 6],
            ['attendanceId' => 'ATT1002', 'studentId' => 'STU1002', 'studentName' => 'Priya Singh', 'subjectId' => 'SUB1001', 'subject' => 'DBMS', 'facultyId' => 'FAC1001', 'date' => '2026-08-28', 'status' => 'Absent', 'course' => 'B.Tech CSE', 'semester' => 6]
        ],
        'timetable' => [
            ['timetableId' => 'TTE1001', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'section' => 'A', 'day' => 'Monday', 'time' => '09:00 - 10:00', 'subject' => 'Database Management Systems', 'faculty' => 'Dr. Ananya Sen', 'roomNumber' => 'CSE-204'],
            ['timetableId' => 'TTE1002', 'department' => 'CSE', 'course' => 'B.Tech CSE', 'semester' => 6, 'section' => 'A', 'day' => 'Monday', 'time' => '10:00 - 11:00', 'subject' => 'Operating Systems', 'faculty' => 'Prof. Arjun Mehta', 'roomNumber' => 'CSE-205']
        ],
        'exams' => [
            ['examId' => 'EXAM1001', 'examName' => 'Mid Semester Examination', 'course' => 'B.Tech CSE', 'semester' => 6, 'subject' => 'Database Management Systems', 'examDate' => '2026-09-15', 'startTime' => '10:00', 'endTime' => '12:00', 'room' => 'Hall A', 'totalMarks' => 100, 'passingMarks' => 40, 'status' => 'Published']
        ],
        'results' => [
            ['resultId' => 'RES1001', 'studentId' => 'STU1001', 'student' => 'Rahul Kumar', 'subject' => 'Database Management Systems', 'examId' => 'EXAM1001', 'internalMarks' => 25, 'theoryMarks' => 62, 'practicalMarks' => 0, 'totalMarks' => 87, 'percentage' => 87, 'grade' => 'A', 'resultStatus' => 'Pass']
        ],
        'fees' => [
            ['feeId' => 'FEE1001', 'studentId' => 'STU1001', 'studentName' => 'Rahul Kumar', 'course' => 'B.Tech CSE', 'semester' => 6, 'feeType' => 'Tuition Fee', 'totalAmount' => 85000, 'paidAmount' => 60000, 'dueAmount' => 25000, 'paymentStatus' => 'Partially Paid', 'paymentDate' => '2026-08-18', 'paymentMethod' => 'UPI', 'transactionId' => 'TXN984512'],
            ['feeId' => 'FEE1002', 'studentId' => 'STU1002', 'studentName' => 'Priya Singh', 'course' => 'B.Tech CSE', 'semester' => 6, 'feeType' => 'Tuition Fee', 'totalAmount' => 85000, 'paidAmount' => 85000, 'dueAmount' => 0, 'paymentStatus' => 'Paid', 'paymentDate' => '2026-08-12', 'paymentMethod' => 'Card', 'transactionId' => 'TXN984513']
        ],
        'assignments' => [
            ['assignmentId' => 'ASN1001', 'title' => 'SQL Transaction Case Study', 'description' => 'Analyze isolation levels in a banking system.', 'subject' => 'DBMS', 'faculty' => 'Dr. Ananya Sen', 'course' => 'B.Tech CSE', 'semester' => 6, 'dueDate' => '2026-09-05', 'attachment' => 'assignment-dbms.pdf', 'createdDate' => '2026-08-25', 'status' => 'Open']
        ],
        'materials' => [
            ['materialId' => 'MAT1001', 'title' => 'DBMS Normalization Notes', 'description' => '1NF through BCNF with examples.', 'subject' => 'DBMS', 'course' => 'B.Tech CSE', 'semester' => 6, 'uploadedBy' => 'Dr. Ananya Sen', 'file' => 'dbms-normalization.pdf', 'uploadDate' => '2026-08-20']
        ],
        'notices' => [
            ['noticeId' => 'NOT1001', 'title' => 'Mid Semester Exam Schedule Published', 'description' => 'Students can view the detailed schedule from the examination module.', 'category' => 'Examination', 'publishedBy' => 'College Admin', 'publishDate' => '2026-08-28', 'expiryDate' => '2026-09-20', 'attachment' => '', 'status' => 'Important'],
            ['noticeId' => 'NOT1002', 'title' => 'Placement Orientation', 'description' => 'Final-year students should attend the training auditorium session.', 'category' => 'Placement', 'publishedBy' => 'College Admin', 'publishDate' => '2026-08-26', 'expiryDate' => '2026-09-03', 'attachment' => '', 'status' => 'Active']
        ],
        'events' => [
            ['eventId' => 'EVT1001', 'eventName' => 'TechFest 2026', 'description' => 'Coding, robotics, and innovation showcase.', 'eventDate' => '2026-09-22', 'startTime' => '09:30', 'endTime' => '17:30', 'venue' => 'Main Auditorium', 'organizer' => 'CSE Department', 'image' => '', 'registrationRequired' => 'Yes', 'status' => 'Upcoming']
        ],
        'submissions' => []
    ];
}

function store_path(): string
{
    return __DIR__ . '/../data/store.json';
}

function load_store(): array
{
    $path = store_path();
    if (!file_exists($path)) {
        file_put_contents($path, json_encode(demo_store(), JSON_PRETTY_PRINT));
    }
    return json_decode(file_get_contents($path), true) ?: demo_store();
}

function save_store(array $store): void
{
    file_put_contents(store_path(), json_encode($store, JSON_PRETTY_PRINT));
}

function mongo_available(): bool
{
    return extension_loaded('mongodb') && getenv('MONGODB_DISABLE') !== '1';
}

function mongo_db_name(): string
{
    return getenv('MONGODB_DATABASE') ?: 'college_management_system';
}

function mongo_manager(): ?MongoDB\Driver\Manager
{
    if (!mongo_available()) {
        return null;
    }
    try {
        $uri = getenv('MONGODB_URI') ?: 'mongodb://127.0.0.1:27017/?serverSelectionTimeoutMS=800';
        $manager = new MongoDB\Driver\Manager($uri);
        $command = new MongoDB\Driver\Command(['ping' => 1]);
        $manager->executeCommand('admin', $command);
        return $manager;
    } catch (Throwable) {
        return null;
    }
}

function mongo_seed(MongoDB\Driver\Manager $manager, string $collection): void
{
    $namespace = mongo_db_name() . '.' . $collection;
    $count = current($manager->executeCommand(mongo_db_name(), new MongoDB\Driver\Command(['count' => $collection]))->toArray())->n ?? 0;
    if ($count > 0) {
        return;
    }
    $seed = load_store()[$collection] ?? [];
    $bulk = new MongoDB\Driver\BulkWrite();
    foreach ($seed as $row) {
        $bulk->insert($row);
    }
    if (count($seed)) {
        $manager->executeBulkWrite($namespace, $bulk);
    }
}

function normalize_mongo(array|object $document): array
{
    $row = json_decode(json_encode($document), true) ?: [];
    unset($row['_id']);
    return $row;
}

function list_records(string $collection, array $filters = []): array
{
    if ($manager = mongo_manager()) {
        mongo_seed($manager, $collection);
        $query = [];
        foreach ($filters as $key => $value) {
            if ($value !== '' && $value !== null && $key !== 'id') {
                $query[$key] = ['$regex' => (string)$value, '$options' => 'i'];
            }
        }
        $cursor = $manager->executeQuery(mongo_db_name() . '.' . $collection, new MongoDB\Driver\Query($query));
        return array_map('normalize_mongo', $cursor->toArray());
    }
    $store = load_store();
    $rows = $store[$collection] ?? [];
    foreach ($filters as $key => $value) {
        if ($value === '' || $value === null) {
            continue;
        }
        $rows = array_values(array_filter($rows, fn($row) => str_contains(strtolower((string)($row[$key] ?? '')), strtolower((string)$value))));
    }
    return $rows;
}

function save_record(string $collection, array $payload, ?string $id = null): array
{
    $map = collection_map();
    $idField = $map[$collection] ?? 'id';
    if ($manager = mongo_manager()) {
        mongo_seed($manager, $collection);
        $namespace = mongo_db_name() . '.' . $collection;
        if ($id) {
            $bulk = new MongoDB\Driver\BulkWrite();
            $bulk->update([$idField => $id], ['$set' => array_merge($payload, [$idField => $id])], ['multi' => false]);
            $result = $manager->executeBulkWrite($namespace, $bulk);
            if ($result->getMatchedCount() === 0) {
                respond(false, ucfirst($collection) . ' record not found', null, 404);
            }
            return array_values(array_filter(list_records($collection), fn($row) => ($row[$idField] ?? '') === $id))[0];
        }
        $payload[$idField] = $payload[$idField] ?? strtoupper(substr($collection, 0, 3)) . random_int(1000, 9999);
        $bulk = new MongoDB\Driver\BulkWrite();
        $bulk->insert($payload);
        $manager->executeBulkWrite($namespace, $bulk);
        return $payload;
    }
    $store = load_store();
    $rows = $store[$collection] ?? [];
    if ($id) {
        foreach ($rows as &$row) {
            if (($row[$idField] ?? '') === $id) {
                $row = array_merge($row, $payload, [$idField => $id]);
                $store[$collection] = $rows;
                save_store($store);
                return $row;
            }
        }
        respond(false, ucfirst($collection) . ' record not found', null, 404);
    }
    $prefix = strtoupper(substr($collection, 0, 3));
    $payload[$idField] = $payload[$idField] ?? $prefix . random_int(1000, 9999);
    $rows[] = $payload;
    $store[$collection] = $rows;
    save_store($store);
    return $payload;
}

function delete_record(string $collection, string $id): void
{
    if ($manager = mongo_manager()) {
        mongo_seed($manager, $collection);
        $idField = collection_map()[$collection] ?? 'id';
        $bulk = new MongoDB\Driver\BulkWrite();
        $bulk->delete([$idField => $id], ['limit' => 1]);
        $result = $manager->executeBulkWrite(mongo_db_name() . '.' . $collection, $bulk);
        if ($result->getDeletedCount() === 0) {
            respond(false, ucfirst($collection) . ' record not found', null, 404);
        }
        return;
    }
    $store = load_store();
    $idField = collection_map()[$collection] ?? 'id';
    $before = count($store[$collection] ?? []);
    $store[$collection] = array_values(array_filter($store[$collection] ?? [], fn($row) => ($row[$idField] ?? '') !== $id));
    save_store($store);
    if (count($store[$collection]) === $before) {
        respond(false, ucfirst($collection) . ' record not found', null, 404);
    }
}

function crud_endpoint(string $collection, array $roles = ['Admin']): void
{
    cors();
    require_auth($roles);
    $method = $_SERVER['REQUEST_METHOD'];
    $id = $_GET['id'] ?? null;
    if ($method === 'GET') {
        respond(true, ucfirst($collection) . ' fetched successfully', list_records($collection, $_GET));
    }
    if ($method === 'POST') {
        respond(true, ucfirst($collection) . ' added successfully', save_record($collection, input()), 201);
    }
    if ($method === 'PUT') {
        if (!$id) respond(false, 'Missing record id', null, 422);
        respond(true, ucfirst($collection) . ' updated successfully', save_record($collection, input(), $id));
    }
    if ($method === 'DELETE') {
        if (!$id) respond(false, 'Missing record id', null, 422);
        delete_record($collection, $id);
        respond(true, ucfirst($collection) . ' deleted successfully');
    }
    respond(false, 'Method not allowed', null, 405);
}

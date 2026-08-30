<?php
require_once __DIR__ . '/../config/database.php';
cors();
$auth = require_auth();
foreach (list_records('users') as $user) {
    if ($user['id'] === $auth['id']) {
        unset($user['password']);
        respond(true, 'Profile fetched successfully', $user);
    }
}
respond(false, 'Profile not found', null, 404);

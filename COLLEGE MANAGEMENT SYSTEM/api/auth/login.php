<?php
require_once __DIR__ . '/../config/database.php';
cors();
$data = input();
$email = strtolower(trim($data['email'] ?? $data['username'] ?? ''));
$password = $data['password'] ?? '';
$role = $data['role'] ?? '';
foreach (list_records('users') as $user) {
    if (strtolower($user['email']) === $email && $user['role'] === $role && password_verify($password, $user['password'])) {
        unset($user['password']);
        respond(true, 'Login successful', ['user' => $user, 'token' => token_for($user)]);
    }
}
respond(false, 'Invalid credentials', null, 401);

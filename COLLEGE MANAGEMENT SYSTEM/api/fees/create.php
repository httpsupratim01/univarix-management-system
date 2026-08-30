<?php
require_once __DIR__ . '/../config/database.php';
cors();
require_auth(['Admin']);
$data = input();
$data['dueAmount'] = max(0, (float)($data['totalAmount'] ?? 0) - (float)($data['paidAmount'] ?? 0));
$data['paymentStatus'] = $data['dueAmount'] <= 0 ? 'Paid' : ((float)($data['paidAmount'] ?? 0) > 0 ? 'Partially Paid' : 'Pending');
respond(true, 'Fee record added successfully', save_record('fees', $data), 201);

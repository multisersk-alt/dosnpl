<?php
require_once __DIR__ . '/includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = sanitize($_POST['name'] ?? '');
    $email = sanitize($_POST['email'] ?? '');
    $mobile = sanitize($_POST['mobile'] ?? '');
    $department = sanitize($_POST['department'] ?? '');
    $message = sanitize($_POST['message'] ?? '');
    
    if ($name && $message) {
        $stmt = $pdo->prepare("INSERT INTO enquiries (name, email, mobile, department, message) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $mobile, $department, $message]);
        header('Location: contact.html?success=1');
        exit;
    }
}
header('Location: contact.html?error=1');
exit;

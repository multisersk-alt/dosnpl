<?php
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$data = json_decode(file_get_contents('php://input'), true);
$attemptId = (int)($data['attempt_id'] ?? 0);
$questionId = (int)($data['question_id'] ?? 0);
$answer = $data['answer'] ?? null;

if (!$attemptId || !$questionId) jsonResponse(['error' => 'Invalid'], 400);

// Verify attempt belongs to user
$stmt = $pdo->prepare("SELECT id FROM test_attempts WHERE id = ? AND user_id = ?");
$stmt->execute([$attemptId, $_SESSION['user_id']]);
if (!$stmt->fetch()) jsonResponse(['error' => 'Unauthorized'], 403);

$isNumeric = is_numeric($answer);
$stmt = $pdo->prepare("INSERT INTO test_answers (attempt_id, question_id, selected_option, text_answer) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE selected_option = VALUES(selected_option), text_answer = VALUES(text_answer)");
$stmt->execute([$attemptId, $questionId, $isNumeric ? (int)$answer : null, $isNumeric ? null : $answer]);

jsonResponse(['success' => true]);

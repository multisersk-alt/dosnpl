<?php
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$data = json_decode(file_get_contents('php://input'), true);
$attemptId = (int)($data['attempt_id'] ?? 0);

$stmt = $pdo->prepare("SELECT * FROM test_attempts WHERE id = ? AND user_id = ?");
$stmt->execute([$attemptId, $_SESSION['user_id']]);
$attempt = $stmt->fetch();
if (!$attempt) jsonResponse(['error' => 'Invalid attempt'], 403);

// Get questions and calculate score
$questions = $pdo->prepare("SELECT q.*, aq.display_order FROM attempt_questions aq JOIN questions q ON aq.question_id = q.id WHERE aq.attempt_id = ?");
$questions->execute([$attemptId]);
$questions = $questions->fetchAll();

$answers = $pdo->prepare("SELECT * FROM test_answers WHERE attempt_id = ?");
$answers->execute([$attemptId]);
$answers = $answers->fetchAll(PDO::FETCH_UNIQUE);

$score = 0;
$total = 0;
foreach ($questions as $q) {
    if (in_array($q['question_type'], ['mcq', 'audio', 'image'])) {
        $total++;
        $ans = $answers[$q['id']] ?? null;
        if ($ans && (int)$ans['selected_option'] === (int)$q['correct_option']) {
            $score += $q['marks'];
            $pdo->prepare("UPDATE test_answers SET is_correct = 1 WHERE attempt_id = ? AND question_id = ?")->execute([$attemptId, $q['id']]);
        }
    }
}

$percentage = $total ? round(($score / $total) * 100, 2) : 0;
$test = $pdo->prepare("SELECT pass_marks FROM mock_tests WHERE department = ? AND status = 'published' LIMIT 1");
$test->execute([$attempt['department']]);
$test = $test->fetch();
$passed = $percentage >= ($test['pass_marks'] ?? 50);

$pdo->prepare("UPDATE test_attempts SET score = ?, total_questions = ?, percentage = ?, status = 'completed', completed_at = NOW() WHERE id = ?")->execute([$score, $total, $percentage, $attemptId]);

// Certificate for accounting if passed
if ($attempt['department'] === 'accounting' && $passed) {
    $pdo->prepare("INSERT INTO certificates (user_id, department, score) VALUES (?, 'accounting', ?)")->execute([$_SESSION['user_id'], $percentage]);
}

jsonResponse(['score' => $score, 'total' => $total, 'percentage' => $percentage, 'passed' => $passed]);

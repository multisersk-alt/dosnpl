<?php
require_once __DIR__ . '/includes/auth.php';
requireLogin();

$testId = (int)($_GET['test'] ?? 0);
$user = getCurrentUser();

$test = $pdo->prepare("SELECT * FROM mock_tests WHERE id = ? AND status = 'published'");
$test->execute([$testId]);
$test = $test->fetch();

if (!$test) die('Test not found or not published.');

// Check existing attempt
$stmt = $pdo->prepare("SELECT * FROM test_attempts WHERE user_id = ? AND department = ? AND status = 'in_progress' ORDER BY id DESC LIMIT 1");
$stmt->execute([$user['id'], $test['department']]);
$attempt = $stmt->fetch();

if (!$attempt && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['start'])) {
    // Create attempt
    $pdo->prepare("INSERT INTO test_attempts (user_id, department, status) VALUES (?, ?, 'in_progress')")->execute([$user['id'], $test['department']]);
    $attemptId = $pdo->lastInsertId();
    
    // Select questions
    if ($test['selection_mode'] === 'random') {
        $qStmt = $pdo->prepare("SELECT id FROM questions WHERE department = ? AND status = 'active' ORDER BY RAND() LIMIT ?");
        $qStmt->execute([$test['department'], $test['total_questions']]);
    } else {
        $qStmt = $pdo->prepare("SELECT question_id as id FROM mock_test_questions WHERE mock_test_id = ? ORDER BY display_order LIMIT ?");
        $qStmt->execute([$testId, $test['total_questions']]);
    }
    $qIds = $qStmt->fetchAll(PDO::FETCH_COLUMN);
    
    foreach ($qIds as $i => $qid) {
        $pdo->prepare("INSERT INTO attempt_questions (attempt_id, question_id, display_order) VALUES (?, ?, ?)")->execute([$attemptId, $qid, $i + 1]);
    }
    
    header("Location: exam.php?test=$testId");
    exit;
}

if ($attempt) {
    $questions = $pdo->prepare("SELECT q.*, aq.display_order FROM attempt_questions aq JOIN questions q ON aq.question_id = q.id WHERE aq.attempt_id = ? ORDER BY aq.display_order");
    $questions->execute([$attempt['id']]);
    $questions = $questions->fetchAll();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title><?= htmlspecialchars($test['title']) ?> | DOS</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/exam.css">
</head>
<body>
  <nav class="navbar">
    <div class="nav-container">
      <a href="index.html" class="logo"><img src="assets/images/logo-header.png" alt="DOS"></a>
    </div>
  </nav>

  <?php if (!$attempt): ?>
  <div class="exam-container">
    <div class="question-box text-center">
      <h2><?= htmlspecialchars($test['title']) ?></h2>
      <p>Department: <?= ucfirst($test['department']) ?></p>
      <p>Questions: <?= $test['total_questions'] ?> | Duration: <?= $test['duration_minutes'] ?> min | Marks: <?= $test['total_marks'] ?></p>
      <p>Pass Marks: <?= $test['pass_marks'] ?></p>
      <?php if ($test['instructions']): ?><p><em><?= nl2br(htmlspecialchars($test['instructions'])) ?></em></p><?php endif; ?>
      <form method="POST"><button type="submit" name="start" class="btn btn-primary">Start Test</button></form>
    </div>
  </div>
  <?php else: ?>
  <div id="examApp" data-attempt="<?= $attempt['id'] ?>" data-duration="<?= $test['duration_minutes'] * 60 ?>" data-questions='<?= json_encode($questions) ?>'></div>
  <script src="js/exam-engine.js"></script>
  <?php endif; ?>
</body>
</html>

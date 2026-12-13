<?php
require_once __DIR__ . '/../includes/auth.php';
requireAdmin();

$page = $_GET['page'] ?? 'list';
$message = '';

// Handle actions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['create_test'])) {
        $stmt = $pdo->prepare("INSERT INTO mock_tests (title, department, level, instructions, total_questions, duration_minutes, total_marks, marks_per_question, pass_marks, selection_mode, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')");
        $stmt->execute([
            sanitize($_POST['title']),
            $_POST['department'],
            sanitize($_POST['level'] ?? ''),
            sanitize($_POST['instructions'] ?? ''),
            (int)$_POST['total_questions'],
            (int)$_POST['duration'],
            (int)$_POST['total_marks'],
            (float)$_POST['marks_per_q'],
            (float)$_POST['pass_marks'],
            $_POST['selection_mode']
        ]);
        $message = 'Test created successfully.';
    }
    
    if (isset($_POST['add_question'])) {
        $imagePath = null;
        $audioPath = null;
        
        if (!empty($_FILES['question_image']['name'])) {
            $result = uploadFile($_FILES['question_image'], 'questions', ALLOWED_IMAGE_TYPES);
            if ($result['success']) $imagePath = $result['path'];
        }
        if (!empty($_FILES['question_audio']['name'])) {
            $result = uploadFile($_FILES['question_audio'], 'questions', ALLOWED_AUDIO_TYPES);
            if ($result['success']) $audioPath = $result['path'];
        }
        
        $stmt = $pdo->prepare("INSERT INTO questions (department, section_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_option, image_path, audio_path, marks, difficulty, topic, level, explanation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $_POST['department'],
            $_POST['section_id'] ?: null,
            $_POST['question_text'],
            $_POST['question_type'],
            $_POST['option_a'] ?? null,
            $_POST['option_b'] ?? null,
            $_POST['option_c'] ?? null,
            $_POST['option_d'] ?? null,
            $_POST['correct_option'] ?? null,
            $imagePath,
            $audioPath,
            (int)($_POST['marks'] ?? 1),
            $_POST['difficulty'] ?? 'medium',
            sanitize($_POST['topic'] ?? ''),
            sanitize($_POST['level'] ?? ''),
            sanitize($_POST['explanation'] ?? '')
        ]);
        $message = 'Question added to bank.';
    }
}

$tests = $pdo->query("SELECT * FROM mock_tests ORDER BY created_at DESC")->fetchAll();
$sections = $pdo->query("SELECT * FROM question_sections ORDER BY department, section_name")->fetchAll();
$questionCount = $pdo->query("SELECT department, COUNT(*) as cnt FROM questions WHERE status = 'active' GROUP BY department")->fetchAll(PDO::FETCH_KEY_PAIR);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mock Test Management | DOS</title>
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/dashboard.css">
</head>
<body>
  <div class="dashboard-layout">
    <aside class="sidebar">
      <h3>Admin Panel</h3>
      <ul class="sidebar-menu">
        <li><a href="dashboard.php">Overview</a></li>
        <li><a href="mock-tests.php" class="active">Mock Tests</a></li>
        <li><a href="questions.php">Question Bank</a></li>
        <li><a href="results.php">Results</a></li>
        <li><a href="logout.php" style="color:#ff6b6b;">Logout</a></li>
      </ul>
    </aside>
    <main class="main-content">
      <h2>Mock Test Management</h2>
      <?php if ($message): ?><p style="color:#2e7d32;"><?= $message ?></p><?php endif; ?>
      
      <div class="card" style="margin-bottom:1.5rem;">
        <div class="card-body">
          <h3>Create New Mock Test</h3>
          <form method="POST">
            <div class="form-group"><label>Test Title *</label><input type="text" name="title" required></div>
            <div class="form-group">
              <label>Department *</label>
              <select name="department" required>
                <option value="accounting">Professional Accounting</option>
                <option value="korean">Korean EPS-UBT</option>
                <option value="german">German Language</option>
              </select>
            </div>
            <div class="form-group"><label>Level (A1/A2/B1/B2 or blank)</label><input type="text" name="level"></div>
            <div class="form-group"><label>Instructions</label><textarea name="instructions" rows="2"></textarea></div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:1rem;">
              <div class="form-group"><label>Total Questions</label><input type="number" name="total_questions" value="50"></div>
              <div class="form-group"><label>Duration (min)</label><input type="number" name="duration" value="50"></div>
              <div class="form-group"><label>Total Marks</label><input type="number" name="total_marks" value="50"></div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:1rem;">
              <div class="form-group"><label>Marks/Question</label><input type="number" step="0.5" name="marks_per_q" value="1"></div>
              <div class="form-group"><label>Pass Marks</label><input type="number" step="0.5" name="pass_marks" value="25"></div>
              <div class="form-group">
                <label>Selection Mode</label>
                <select name="selection_mode"><option value="fixed">Fixed</option><option value="random">Random from Pool</option></select>
              </div>
            </div>
            <button type="submit" name="create_test" class="btn btn-primary">Create Test</button>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <h3>Existing Tests</h3>
          <table class="applicant-table">
            <thead><tr><th>Title</th><th>Department</th><th>Questions</th><th>Duration</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <?php foreach ($tests as $t): ?>
              <tr>
                <td><?= htmlspecialchars($t['title']) ?></td>
                <td><?= ucfirst($t['department']) ?></td>
                <td><?= $t['total_questions'] ?></td>
                <td><?= $t['duration_minutes'] ?> min</td>
                <td><?= $t['status'] ?></td>
                <td>
                  <a href="?publish=<?= $t['id'] ?>" class="btn btn-outline" style="padding:0.3rem 0.6rem;">Publish</a>
                </td>
              </tr>
              <?php endforeach; ?>
              <?php if (empty($tests)): ?><tr><td colspan="6">No tests created yet.</td></tr><?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-top:1.5rem;">
        <div class="card-body">
          <h3>Question Bank Summary</h3>
          <p>Accounting: <?= $questionCount['accounting'] ?? 0 ?> questions</p>
          <p>Korean: <?= $questionCount['korean'] ?? 0 ?> questions</p>
          <p>German: <?= $questionCount['german'] ?? 0 ?> questions</p>
          <a href="questions.php" class="btn btn-primary">Manage Question Bank</a>
        </div>
      </div>
    </main>
  </div>
</body>
</html>

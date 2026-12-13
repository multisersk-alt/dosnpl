<?php
require_once __DIR__ . '/../includes/auth.php';
requireAdmin();

$message = '';
$page = max(1, (int)($_GET['p'] ?? 1));
$perPage = 20;
$offset = ($page - 1) * $perPage;

$dept = $_GET['dept'] ?? '';
$where = $dept ? "WHERE department = " . $pdo->quote($dept) : "";

$total = $pdo->query("SELECT COUNT(*) FROM questions $where")->fetchColumn();
$questions = $pdo->query("SELECT q.*, s.section_name FROM questions q LEFT JOIN question_sections s ON q.section_id = s.id $where ORDER BY q.id DESC LIMIT $perPage OFFSET $offset")->fetchAll();
$sections = $pdo->query("SELECT * FROM question_sections")->fetchAll();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_question'])) {
    $imagePath = $audioPath = null;
    if (!empty($_FILES['image']['name'])) {
        $r = uploadFile($_FILES['image'], 'questions', ALLOWED_IMAGE_TYPES);
        if ($r['success']) $imagePath = $r['path'];
    }
    if (!empty($_FILES['audio']['name'])) {
        $r = uploadFile($_FILES['audio'], 'questions', ALLOWED_AUDIO_TYPES);
        if ($r['success']) $audioPath = $r['path'];
    }
    $stmt = $pdo->prepare("INSERT INTO questions (department, section_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_option, image_path, audio_path, marks, difficulty, topic, explanation) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    $stmt->execute([
        $_POST['department'], $_POST['section_id'] ?: null, $_POST['question_text'], $_POST['question_type'],
        $_POST['opt_a'] ?? null, $_POST['opt_b'] ?? null, $_POST['opt_c'] ?? null, $_POST['opt_d'] ?? null,
        $_POST['correct'] ?? null, $imagePath, $audioPath, (int)($_POST['marks'] ?? 1),
        $_POST['difficulty'] ?? 'medium', sanitize($_POST['topic'] ?? ''), sanitize($_POST['explanation'] ?? '')
    ]);
    $message = 'Question added.';
    header('Location: questions.php?dept=' . $_POST['department']);
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Question Bank | DOS</title>
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/dashboard.css">
</head>
<body>
  <div class="dashboard-layout">
    <aside class="sidebar">
      <h3>Admin</h3>
      <ul class="sidebar-menu">
        <li><a href="mock-tests.php">Mock Tests</a></li>
        <li><a href="questions.php" class="active">Question Bank</a></li>
        <li><a href="logout.php">Logout</a></li>
      </ul>
    </aside>
    <main class="main-content">
      <h2>Question Bank <small>(<?= $total ?> total)</small></h2>
      <?php if ($message): ?><p style="color:green;"><?= $message ?></p><?php endif; ?>

      <div class="filter-bar">
        <a href="?dept=accounting" class="btn btn-outline">Accounting</a>
        <a href="?dept=korean" class="btn btn-outline">Korean</a>
        <a href="?dept=german" class="btn btn-outline">German</a>
        <a href="?" class="btn btn-outline">All</a>
      </div>

      <div class="card">
        <div class="card-body">
          <h3>Add Question</h3>
          <form method="POST" enctype="multipart/form-data">
            <div class="form-group">
              <label>Department</label>
              <select name="department" required>
                <option value="accounting">Accounting</option>
                <option value="korean">Korean</option>
                <option value="german">German</option>
              </select>
            </div>
            <div class="form-group">
              <label>Section</label>
              <select name="section_id">
                <option value="">-- Select --</option>
                <?php foreach ($sections as $s): ?>
                <option value="<?= $s['id'] ?>"><?= $s['department'] ?> - <?= $s['section_name'] ?></option>
                <?php endforeach; ?>
              </select>
            </div>
            <div class="form-group"><label>Question Text *</label><textarea name="question_text" rows="3" required></textarea></div>
            <div class="form-group">
              <label>Type</label>
              <select name="question_type">
                <option value="mcq">MCQ</option>
                <option value="audio">Audio</option>
                <option value="image">Image</option>
                <option value="writing">Writing</option>
                <option value="speaking">Speaking</option>
              </select>
            </div>
            <div class="form-group"><label>Option A</label><input type="text" name="opt_a"></div>
            <div class="form-group"><label>Option B</label><input type="text" name="opt_b"></div>
            <div class="form-group"><label>Option C</label><input type="text" name="opt_c"></div>
            <div class="form-group"><label>Option D</label><input type="text" name="opt_d"></div>
            <div class="form-group"><label>Correct (0=A,1=B,2=C,3=D)</label><input type="number" name="correct" min="0" max="3"></div>
            <div class="form-group"><label>Image</label><input type="file" name="image" accept="image/*"></div>
            <div class="form-group"><label>Audio (MP3)</label><input type="file" name="audio" accept="audio/*"></div>
            <div class="form-group"><label>Difficulty</label>
              <select name="difficulty"><option>easy</option><option selected>medium</option><option>hard</option></select>
            </div>
            <div class="form-group"><label>Topic</label><input type="text" name="topic"></div>
            <div class="form-group"><label>Explanation</label><textarea name="explanation" rows="2"></textarea></div>
            <button type="submit" name="add_question" class="btn btn-primary">Add Question</button>
          </form>
        </div>
      </div>

      <div class="card" style="margin-top:1.5rem;">
        <div class="card-body">
          <h3>Questions (Page <?= $page ?>)</h3>
          <table class="applicant-table">
            <thead><tr><th>ID</th><th>Dept</th><th>Section</th><th>Question</th><th>Type</th><th>Difficulty</th></tr></thead>
            <tbody>
              <?php foreach ($questions as $q): ?>
              <tr>
                <td><?= $q['id'] ?></td>
                <td><?= $q['department'] ?></td>
                <td><?= $q['section_name'] ?? '-' ?></td>
                <td><?= htmlspecialchars(substr($q['question_text'], 0, 80)) ?>...</td>
                <td><?= $q['question_type'] ?></td>
                <td><?= $q['difficulty'] ?></td>
              </tr>
              <?php endforeach; ?>
            </tbody>
          </table>
          <?php if ($total > $perPage): ?>
          <p>Page <?= $page ?> of <?= ceil($total / $perPage) ?>
            <?php if ($page > 1): ?><a href="?p=<?= $page-1 ?>&dept=<?= $dept ?>">Prev</a><?php endif; ?>
            <?php if ($page * $perPage < $total): ?><a href="?p=<?= $page+1 ?>&dept=<?= $dept ?>">Next</a><?php endif; ?>
          </p>
          <?php endif; ?>
        </div>
      </div>
    </main>
  </div>
</body>
</html>

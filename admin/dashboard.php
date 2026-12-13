<?php
require_once __DIR__ . '/../includes/auth.php';
requireAdmin();

$user = getCurrentUser();

// Stats
$stats = [
    'students' => $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'student'")->fetchColumn(),
    'leads' => $pdo->query("SELECT COUNT(*) FROM leads")->fetchColumn(),
    'enquiries' => $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn(),
    'team' => $pdo->query("SELECT COUNT(*) FROM team_members WHERE status = 'active'")->fetchColumn(),
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard | DOS Multi Services</title>
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/dashboard.css">
</head>
<body>
  <div class="dashboard-layout">
    <aside class="sidebar">
      <h3>Admin Panel</h3>
      <ul class="sidebar-menu">
        <li><a href="dashboard.php" class="active">Overview</a></li>
        <li><a href="team.php">Team Management</a></li>
        <li><a href="leads.php">CRM / Leads</a></li>
        <li><a href="enquiries.php">Enquiries</a></li>
        <li><a href="logout.php" style="color:#ff6b6b;">Logout</a></li>
      </ul>
    </aside>
    <main class="main-content">
      <h2>Welcome, <?= htmlspecialchars($user['full_name']) ?></h2>
      <div class="stats-grid">
        <div class="stat-card"><p>Students</p><h3><?= $stats['students'] ?></h3></div>
        <div class="stat-card"><p>Leads</p><h3><?= $stats['leads'] ?></h3></div>
        <div class="stat-card"><p>New Enquiries</p><h3><?= $stats['enquiries'] ?></h3></div>
        <div class="stat-card"><p>Team Members</p><h3><?= $stats['team'] ?></h3></div>
      </div>
      <p><em>This is the PHP-powered admin dashboard. Additional management pages can be added as needed.</em></p>
    </main>
  </div>
</body>
</html>

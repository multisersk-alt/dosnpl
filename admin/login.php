<?php
require_once __DIR__ . '/../includes/auth.php';

if (isAdmin()) {
    redirect('/admin/dashboard.php');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = sanitize($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    if (loginUser($email, $password) && isAdmin()) {
        redirect('/admin/dashboard.php');
    } else {
        $error = 'Invalid credentials or not an admin account.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Login | DOS Multi Services</title>
  <link rel="stylesheet" href="../css/style.css">
</head>
<body style="background:#f5f8fc;">
  <div class="auth-container" style="max-width:400px; margin:5rem auto; background:white; padding:2rem; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1);">
    <h2 class="text-center">Admin Login</h2>
    <?php if ($error): ?>
      <p style="color:#dc3545; text-align:center;"><?= $error ?></p>
    <?php endif; ?>
    <form method="POST">
      <div class="form-group">
        <label>Email</label>
        <input type="email" name="email" required>
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" name="password" required>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;">Login</button>
    </form>
  </div>
</body>
</html>

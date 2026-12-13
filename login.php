<?php
require_once __DIR__ . '/includes/auth.php';

if (isLoggedIn()) {
    redirect(isAdmin() ? '/admin/dashboard.php' : '/student-dashboard.php');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = sanitize($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    if (loginUser($email, $password)) {
        redirect(isAdmin() ? '/admin/dashboard.php' : '/student-dashboard.php');
    } else {
        $error = 'Invalid email or password.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Login | DOS Multi Services</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="navbar">
    <div class="nav-container">
      <a href="index.html" class="logo"><img src="assets/images/logo-header.png" alt="DOS Logo"></a>
    </div>
  </nav>
  <div class="auth-container">
    <h2 class="text-center">Student Login</h2>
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
    <p class="text-center mt-2">Don't have an account? <a href="register.php">Register</a></p>
  </div>
</body>
</html>

<?php
require_once __DIR__ . '/includes/auth.php';

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = sanitize($_POST['full_name'] ?? '');
    $email = sanitize($_POST['email'] ?? '');
    $mobile = sanitize($_POST['mobile'] ?? '');
    $department = sanitize($_POST['department'] ?? '');
    $course = sanitize($_POST['course'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirm = $_POST['confirm_password'] ?? '';
    
    if (strlen($password) < 8) {
        $error = 'Password must be at least 8 characters.';
    } elseif ($password !== $confirm) {
        $error = 'Passwords do not match.';
    } else {
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            $error = 'Email already registered.';
        } else {
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO users (full_name, email, mobile, department, course, password, role) VALUES (?, ?, ?, ?, ?, ?, 'student')");
            if ($stmt->execute([$name, $email, $mobile, $department, $course, $hash])) {
                $success = 'Registration successful! You can now login.';
            } else {
                $error = 'Registration failed. Please try again.';
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Register | DOS Multi Services</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="navbar">
    <div class="nav-container">
      <a href="index.html" class="logo"><img src="assets/images/logo-header.png" alt="DOS Logo"></a>
    </div>
  </nav>
  <div class="auth-container">
    <h2 class="text-center">Student Registration</h2>
    <?php if ($error): ?><p style="color:#dc3545; text-align:center;"><?= $error ?></p><?php endif; ?>
    <?php if ($success): ?><p style="color:#2e7d32; text-align:center;"><?= $success ?></p><?php endif; ?>
    <form method="POST">
      <div class="form-group"><label>Full Name *</label><input type="text" name="full_name" required></div>
      <div class="form-group"><label>Email *</label><input type="email" name="email" required></div>
      <div class="form-group"><label>Mobile *</label><input type="tel" name="mobile" required></div>
      <div class="form-group">
        <label>Department *</label>
        <select name="department" required>
          <option value="">Select</option>
          <option>Professional Accounting</option>
          <option>German Language</option>
          <option>Korean Language</option>
        </select>
      </div>
      <div class="form-group"><label>Course</label><input type="text" name="course"></div>
      <div class="form-group"><label>Password *</label><input type="password" name="password" required minlength="8"></div>
      <div class="form-group"><label>Confirm Password *</label><input type="password" name="confirm_password" required></div>
      <button type="submit" class="btn btn-primary" style="width:100%;">Register</button>
    </form>
    <p class="text-center mt-2">Already have an account? <a href="login.php">Login</a></p>
  </div>
</body>
</html>

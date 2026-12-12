// Authentication Demo Functions
// IMPORTANT: This is frontend demonstration only. Real authentication must use a secure backend.
// Never store passwords in localStorage. Never treat this as secure.

function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === 'password' ? 'text' : 'password';
}

function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  const fill = document.getElementById('strengthFill');
  const text = document.getElementById('strengthText');
  if (!fill) return;

  fill.className = 'strength-fill';
  if (strength <= 1) {
    fill.classList.add('strength-weak');
    text.textContent = 'Weak';
  } else if (strength <= 3) {
    fill.classList.add('strength-medium');
    text.textContent = 'Medium';
  } else {
    fill.classList.add('strength-strong');
    text.textContent = 'Strong';
  }
}

// Email OTP Login Demo
// Real OTP requires backend email service. This is frontend simulation only.

let currentOtp = '';
let currentEmail = '';

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function showOtpStep(email) {
  currentEmail = email;
  currentOtp = generateOtp();
  document.getElementById('otpEmailDisplay').textContent = email;
  document.getElementById('demoOtp').textContent = currentOtp;
  document.getElementById('stepEmail').classList.add('hidden');
  document.getElementById('stepOtp').classList.remove('hidden');
  showNotification('OTP sent to your email (Demo: ' + currentOtp + ')', 'success');
}

function backToEmail() {
  document.getElementById('stepOtp').classList.add('hidden');
  document.getElementById('stepEmail').classList.remove('hidden');
}

function resendOtp() {
  showOtpStep(currentEmail);
}

document.addEventListener('DOMContentLoaded', function() {
  const passwordInput = document.getElementById('password');
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      checkPasswordStrength(this.value);
    });
  }

  const emailForm = document.getElementById('emailForm');
  if (emailForm) {
    emailForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      if (!email) return;
      // In real system: check if first login or forgot password, then send OTP via backend
      showOtpStep(email);
    });
  }

  const otpForm = document.getElementById('otpForm');
  if (otpForm) {
    otpForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const entered = document.getElementById('otpInput').value.trim();
      if (entered === currentOtp) {
        showNotification('OTP verified! Logging in...', 'success');
        setTimeout(() => {
          window.location.href = 'student-dashboard.html';
        }, 1000);
      } else {
        showNotification('Invalid OTP. Please try again.', 'error');
      }
    });
  }

  // Keep existing register form handling
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!validateForm(this)) return;
      const pass = document.getElementById('password').value;
      const confirm = document.getElementById('confirmPassword').value;
      if (pass !== confirm) {
        showNotification('Passwords do not match', 'error');
        return;
      }
      showNotification('Registration successful (Demo). You can now login with OTP.', 'success');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
    });
  }
});

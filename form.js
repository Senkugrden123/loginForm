let userData = null;

function showSignup() {
  document.getElementById('signup-form').style.display = 'block';
  document.getElementById('login-form').style.display = 'none';
}

function showLogin() {
  document.getElementById('signup-form').style.display = 'none';
  document.getElementById('login-form').style.display = 'block';
}

function validateEmail(email) {
  return email && email.includes('@') && email.includes('.');
}

function showSuccess(title, message, isLogin = false) {
  document.getElementById('success-title').textContent = title;
  document.getElementById('success-message').textContent = message;
  document.getElementById('success-action-btn').style.display = isLogin ? 'block' : 'none';
  document.getElementById('success-overlay').style.display = 'flex';
  document.getElementById('main-container').style.opacity = '0.3';
}

function hideSuccess() {
  document.getElementById('success-overlay').style.display = 'none';
  document.getElementById('main-container').style.opacity = '1';
}

function hideSuccessAndShowLogout() {
  hideSuccess();
  document.getElementById('auth-forms').style.display = 'none';
  document.getElementById('success-box').innerHTML = `
    <h1>Successfully logged in</h1>
    <p id="welcome-message"></p>
    <button onclick="logout()">Logout</button>
  `;
  document.getElementById('success-overlay').style.display = 'flex';
  document.getElementById('main-container').style.opacity = '0.3';
  document.getElementById('welcome-message').textContent = `Hello, ${userData.name}!`;
}

function signUp() {
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const errorDiv = document.getElementById('signup-error');

  errorDiv.innerHTML = '';

  if (!name)                { errorDiv.innerHTML = 'Name is required.'; return; }
  if (!email || !validateEmail(email)) { errorDiv.innerHTML = 'Valid email is required.'; return; }
  if (password.length < 6)  { errorDiv.innerHTML = 'Password must be at least 6 characters.'; return; }

  userData = { name, email, password };
  
  showSuccess("Successfully signed up!", "Please log in now.");
  setTimeout(() => {
    hideSuccess();
    showLogin();
  }, 2200);
}

function login() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errorDiv = document.getElementById('login-error');

  errorDiv.innerHTML = '';

  if (!email || !validateEmail(email)) { errorDiv.innerHTML = 'Valid email is required.'; return; }
  if (password.length < 6)             { errorDiv.innerHTML = 'Password must be at least 6 characters.'; return; }

  if (!userData || userData.email !== email || userData.password !== password) {
    errorDiv.innerHTML = 'Invalid email or password.';
    return;
  }

  // Show permanent logged-in success screen
  hideSuccessAndShowLogout();
}

function logout() {
  document.getElementById('success-overlay').style.display = 'none';
  document.getElementById('main-container').style.opacity = '1';
  document.getElementById('auth-forms').style.display = 'block';
  showLogin();
  // Optional: clear inputs
  document.querySelectorAll('input').forEach(el => el.value = '');
}

// Start with signup form
showSignup();
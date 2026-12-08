const citizenTab = document.getElementById('citizenTab');
const adminTab = document.getElementById('adminTab');
const identityLabel = document.getElementById('identityLabel');
const identity = document.getElementById('identity');
const roleNote = document.getElementById('roleNote');
const submitBtn = document.getElementById('submitBtn');
const signupLine = document.getElementById('signupLine');
const message = document.getElementById('message');
let selectedRole = 'citizen';

function selectRole(role) {
  selectedRole = role;
  const isAdmin = role === 'admin';
  citizenTab.classList.toggle('active', !isAdmin);
  adminTab.classList.toggle('active', isAdmin);
  citizenTab.setAttribute('aria-selected', String(!isAdmin));
  adminTab.setAttribute('aria-selected', String(isAdmin));
  identityLabel.textContent = isAdmin ? 'Admin ID or official email' : 'Email or phone number';
  identity.placeholder = isAdmin ? 'Enter your admin ID or official email' : 'Enter your email or phone number';
  roleNote.textContent = isAdmin
    ? 'Authorized water authority staff only. Admin access must be verified by the server.'
    : 'Access water status, report problems and track your requests.';
  submitBtn.innerHTML = `Login as ${isAdmin ? 'Admin' : 'Citizen'} <span>→</span>`;
  signupLine.style.display = isAdmin ? 'none' : 'block';
  message.textContent = '';
}
citizenTab.addEventListener('click', () => selectRole('citizen'));
adminTab.addEventListener('click', () => selectRole('admin'));

document.getElementById('togglePassword').addEventListener('click', function () {
  const password = document.getElementById('password');
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  this.textContent = show ? 'Hide' : 'Show';
});

document.getElementById('forgotLink').addEventListener('click', function (event) {
  event.preventDefault();
  message.textContent = 'Password reset will be available after backend integration.';
});

document.getElementById('loginForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const userId = identity.value.trim();
  const password = document.getElementById('password').value;
  if (!userId || !password) {
    message.textContent = 'Please enter your login details.';
    return;
  }

  // FRONTEND DEMO ONLY: this does not authenticate anyone.
  // Replace with a backend API request that verifies the password and role.
  message.textContent = 'Demo mode: opening the selected dashboard. No credentials were verified.';
  const destination = selectedRole === 'admin' ? 'admin.html' : 'index.html';
  window.setTimeout(() => { window.location.href = destination; }, 900);
});

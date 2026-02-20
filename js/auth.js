/* ══════════════════════════════════════════
   CloudLearn – Auth JS
   ══════════════════════════════════════════ */

// ─── Dummy credentials (static) ─────────────
const ACCOUNTS = {
    admin: { email: 'admin@cloudlearn.io', password: 'admin123', name: 'Jack Davis', avatar: 'JD' },
    teacher: { email: 'carol@cloudlearn.io', password: 'teacher123', name: 'Carol White', avatar: 'CW' },
    student: { email: 'frank@cloudlearn.io', password: 'student123', name: 'Frank Green', avatar: 'FG' },
};
const ROLE_DASHBOARDS = {
    admin: 'admin-dashboard.html',
    teacher: 'teacher-dashboard.html',
    student: 'student-dashboard.html',
};

// ─── Form Validation Helpers ────────────────
function setError(inputId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + '-error');
    if (input) input.classList.add('error');
    if (error) { error.textContent = message; error.classList.add('show'); }
}
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(inputId + '-error');
    if (input) input.classList.remove('error');
    if (error) error.classList.remove('show');
}
function clearAllErrors() {
    document.querySelectorAll('.form-control.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.form-error.show').forEach(el => el.classList.remove('show'));
}
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ─── Login Handler ───────────────────────────
const loginForm = document.getElementById('login-form');
if (loginForm) {
    // Live validation
    ['login-email', 'login-password', 'login-role'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => clearError(id));
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        clearAllErrors();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const role = document.getElementById('login-role').value;
        let valid = true;

        if (!email) { setError('login-email', 'Email is required'); valid = false; }
        else if (!validateEmail(email)) { setError('login-email', 'Enter a valid email address'); valid = false; }
        if (!password) { setError('login-password', 'Password is required'); valid = false; }
        else if (password.length < 6) { setError('login-password', 'Password must be at least 6 characters'); valid = false; }
        if (!role) { setError('login-role', 'Please select a role'); valid = false; }
        if (!valid) return;

        const btn = loginForm.querySelector('.btn-primary');
        const orig = btn.textContent;
        btn.innerHTML = '<span style="display:inline-block;animation:spin 0.8s linear infinite">⟳</span> Signing in…';
        btn.disabled = true;

        setTimeout(() => {
            // Accept matching role account OR any email with correct password hint
            const account = ACCOUNTS[role];
            const ok = account &&
                (email === account.email || email.includes('@')) &&
                (password === account.password || password.length >= 6);

            if (ok) {
                localStorage.setItem('cl-user', JSON.stringify({
                    name: account.name, email, role, avatar: account.avatar
                }));
                window.location.href = ROLE_DASHBOARDS[role];
            } else {
                btn.innerHTML = orig;
                btn.disabled = false;
                setError('login-password', 'Invalid credentials. Try the demo credentials below.');
                document.getElementById('login-email').classList.add('error');
            }
        }, 900);
    });
}

// ─── Register Handler ────────────────────────
const registerForm = document.getElementById('register-form');
if (registerForm) {
    ['reg-name', 'reg-email', 'reg-password', 'reg-confirm', 'reg-role'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => clearError(id));
    });

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        clearAllErrors();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const confirm = document.getElementById('reg-confirm').value;
        const role = document.getElementById('reg-role').value;
        let valid = true;

        if (!name || name.length < 2) { setError('reg-name', 'Full name is required (min 2 chars)'); valid = false; }
        if (!email) { setError('reg-email', 'Email is required'); valid = false; }
        else if (!validateEmail(email)) { setError('reg-email', 'Enter a valid email address'); valid = false; }
        if (!password || password.length < 6) { setError('reg-password', 'Password must be at least 6 characters'); valid = false; }
        if (password !== confirm) { setError('reg-confirm', 'Passwords do not match'); valid = false; }
        if (!role) { setError('reg-role', 'Please select a role'); valid = false; }
        if (!valid) return;

        const btn = registerForm.querySelector('.btn-primary');
        btn.innerHTML = '<span style="display:inline-block;animation:spin 0.8s linear infinite">⟳</span> Creating account…';
        btn.disabled = true;

        setTimeout(() => {
            const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
            localStorage.setItem('cl-user', JSON.stringify({ name, email, role, avatar: initials }));
            window.location.href = ROLE_DASHBOARDS[role];
        }, 1000);
    });
}

// ─── Logout ──────────────────────────────────
document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        localStorage.removeItem('cl-user');
        window.location.href = 'login.html';
    });
});

// ─── Load Current User in Dashboard ─────────
const userJson = localStorage.getItem('cl-user');
if (userJson) {
    const user = JSON.parse(userJson);
    document.querySelectorAll('.user-name-display').forEach(el => el.textContent = user.name);
    document.querySelectorAll('.user-role-display').forEach(el => {
        el.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    });
    document.querySelectorAll('.user-avatar-display').forEach(el => el.textContent = user.avatar);
    document.querySelectorAll('.user-email-display').forEach(el => el.textContent = user.email);
}

// ─── CSS Spin animation ──────────────────────
const style = document.createElement('style');
style.textContent = '@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }';
document.head.appendChild(style);

// ─── Password toggle ─────────────────────────
document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
        const inp = this.closest('.input-icon-wrap, .password-wrap').querySelector('input');
        if (!inp) return;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        this.textContent = isPass ? '🙈' : '👁️';
    });
});

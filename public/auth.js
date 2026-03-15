const AUTH_TOKEN_KEY = 'uzhavar_farmer_token';
const AUTH_USER_KEY = 'uzhavar_farmer_user';

const authStatus = document.getElementById('authStatus');
const tabs = document.querySelectorAll('[data-auth-tab]');
const panels = document.querySelectorAll('[data-auth-panel]');
const switchText = document.getElementById('authSwitchText');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const loginForm = document.getElementById('loginAuthForm');
const registerForm = document.getElementById('registerAuthForm');
const googleSignInBlock = document.getElementById('googleSignInBlock');
const googleSignInBtn = document.getElementById('googleSignInBtn');
const googleFallbackBtn = document.getElementById('googleFallbackBtn');

let authConfig = {
  googleClientId: null,
  otpMode: 'demo',
  twilioEnabled: false
};

function setStatus(message, isError = false) {
  if (!authStatus) return;
  authStatus.textContent = message;
  authStatus.classList.remove('status-ok', 'status-error', 'muted');
  authStatus.classList.add(isError ? 'status-error' : 'status-ok');
}

function setMutedStatus(message = 'Use login or Google continue option.') {
  if (!authStatus) return;
  authStatus.textContent = message;
  authStatus.classList.remove('status-ok', 'status-error');
  authStatus.classList.add('muted');
}

function getRedirectPath() {
  const query = new URLSearchParams(window.location.search);
  const redirect = query.get('redirect');
  if (!redirect || !redirect.startsWith('/')) return '/';
  return redirect;
}

function saveSession(token, user) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user || {}));
}

function readSessionToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || '';
}

async function fetchJson(url, options = {}) {
  const token = readSessionToken();
  const headers = { ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

async function loadAuthConfig() {
  try {
    authConfig = await fetchJson('/api/auth/config');
  } catch {
    authConfig = { googleClientId: null, otpMode: 'demo', twilioEnabled: false };
  }
}

function setGoogleFallbackVisible(visible) {
  if (googleSignInBlock) googleSignInBlock.hidden = visible;
  if (googleFallbackBtn) googleFallbackBtn.hidden = !visible;
}

async function handleGoogleCredential(response) {
  const credential = String(response?.credential || '').trim();
  if (!credential) {
    setStatus('Google sign-in failed. Please try again.', true);
    return;
  }

  try {
    const data = await fetchJson('/api/auth/google', {
      method: 'POST',
      body: JSON.stringify({ idToken: credential })
    });
    onAuthSuccess(data, 'Google login');
  } catch (error) {
    setStatus(error.message, true);
  }
}

function initGoogleSignIn() {
  if (!googleSignInBtn) return;
  const hasGoogleRuntime = Boolean(window.google && window.google.accounts && window.google.accounts.id);
  if (!authConfig.googleClientId || !hasGoogleRuntime) {
    setGoogleFallbackVisible(true);
    return;
  }

  try {
    window.google.accounts.id.initialize({
      client_id: authConfig.googleClientId,
      callback: handleGoogleCredential
    });
    window.google.accounts.id.renderButton(googleSignInBtn, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'pill',
      logo_alignment: 'left',
      width: 360
    });
    setGoogleFallbackVisible(false);
  } catch {
    setGoogleFallbackVisible(true);
  }
}

async function waitForGoogleRuntime(timeoutMs = 5000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (window.google && window.google.accounts && window.google.accounts.id) return true;
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  return false;
}

function switchTab(tabName) {
  tabs.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.authTab === tabName);
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.authPanel !== tabName;
  });

  updateAuthCopy(tabName);
}

function applyInitialTab() {
  const query = new URLSearchParams(window.location.search);
  const mode = query.get('mode');
  if (mode === 'register' || mode === 'login') {
    switchTab(mode);
    return;
  }
  switchTab('login');
}

function updateAuthCopy(tabName) {
  if (authTitle) {
    authTitle.textContent = tabName === 'register'
      ? 'Create your farmer account'
      : 'Sign in to Uzhavar Bridge';
  }

  if (authSubtitle) {
    authSubtitle.textContent = tabName === 'register'
      ? 'Sign up once and use all farmer tools.'
      : 'Login with email and password.';
  }

  if (!switchText) return;

  if (tabName === 'register') {
    switchText.innerHTML = 'Already have an account? <button class="auth-lite-switch-btn" type="button" data-auth-switch="login">Sign in</button>';
    return;
  }

  switchText.innerHTML = 'Don\'t have an account? <button class="auth-lite-switch-btn" type="button" data-auth-switch="register">Sign Up now</button>';
}

function onAuthSuccess(payload, sourceLabel) {
  saveSession(payload.token, payload.user);
  setStatus(`${sourceLabel} success. Redirecting...`);
  setTimeout(() => {
    window.location.href = getRedirectPath();
  }, 700);
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    switchTab(tab.dataset.authTab);
    setMutedStatus();
  });
});

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-auth-switch]');
  if (!target) return;
  const mode = target.getAttribute('data-auth-switch');
  if (mode !== 'login' && mode !== 'register') return;
  switchTab(mode);
  setMutedStatus();
});

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(loginForm).entries());
    try {
      const data = await fetchJson('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(body)
      });
      onAuthSuccess(data, 'Login');
    } catch (error) {
      setStatus(error.message, true);
    }
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(registerForm).entries());
    try {
      const data = await fetchJson('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(body)
      });
      onAuthSuccess(data, 'Registration');
    } catch (error) {
      setStatus(error.message, true);
    }
  });
}

if (googleFallbackBtn) {
  googleFallbackBtn.addEventListener('click', async () => {
    const emailInput = window.prompt('Enter your Google email');
    const email = String(emailInput || '').trim().toLowerCase();

    if (!emailInput) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please enter a valid email address.', true);
      return;
    }

    try {
      const data = await fetchJson('/api/auth/google', {
        method: 'POST',
        body: JSON.stringify({
          email,
          name: email.split('@')[0]
        })
      });
      onAuthSuccess(data, 'Google login');
    } catch (error) {
      setStatus(error.message, true);
    }
  });
}

async function checkExistingSession() {
  const token = readSessionToken();
  if (!token) return;
  try {
    const data = await fetchJson('/api/auth/me');
    setStatus(`Already logged in as ${data.user.name}.`);
  } catch {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }
}

async function initAuthPage() {
  applyInitialTab();
  await loadAuthConfig();

  if (authConfig.googleClientId) {
    const ready = await waitForGoogleRuntime();
    if (!ready) {
      setGoogleFallbackVisible(true);
    }
  } else {
    setGoogleFallbackVisible(true);
  }

  initGoogleSignIn();
  await checkExistingSession();
}

initAuthPage();

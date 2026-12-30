const AUTH_API_URL = 'https://your-auth-server.onrender.com';
const AUTH_TOKEN_KEY = 'nanda_auth_token';

function getAuthToken() {
  return sessionStorage.getItem(AUTH_TOKEN_KEY) || '';
}

function setAuthToken(token) {
  if (token) {
    sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

async function authLogin(password) {
  const res = await fetch(${AUTH_API_URL}/api/login, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Login failed');
  }
  setAuthToken(data.token);
  return data;
}

async function authVerifySession() {
  const token = getAuthToken();
  if (!token) return false;

  try {
    const res = await fetch(${AUTH_API_URL}/api/verify, {
      method: 'POST',
      headers: { Authorization: Bearer ${token} }
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setAuthToken('');
      return false;
    }
    return true;
  } catch (err) {
    return false;
  }
}

async function authChangePassword(newPassword) {
  const token = getAuthToken();
  const res = await fetch(${AUTH_API_URL}/api/change-password, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: Bearer ${token}
    },
    body: JSON.stringify({ newPassword })
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Password change failed');
  }
  setAuthToken(data.token);
  return data;
}

function authLogout() {
  setAuthToken('');
  if (typeof showLoginScreen === 'function') {
    showLoginScreen();
  }
}

const BASE_URL = 'http://localhost:5000/api/shared/auth';

export async function login(email, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function register(email, password) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function getWaitingList() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE_URL}/waiting-list`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function getAllUsers() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE_URL}/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function setUserStatus(id, active) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE_URL}/users/${id}/status?active=${active}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

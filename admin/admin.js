const base = '/api';
const loginBox = document.getElementById('loginBox');
const app = document.getElementById('app');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginMsg = document.getElementById('loginMsg');
const msg = document.getElementById('msg');

async function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const res = await fetch(base + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
    credentials: 'include'
  });
  if (res.ok) {
    loginBox.style.display = 'none';
    app.style.display = 'block';
    loadList();
  } else {
    const j = await res.json().catch(() => ({}));
    loginMsg.textContent = j.error || 'Login failed';
  }
}

async function logout() {
  await fetch(base + '/auth/logout', { method: 'POST', credentials: 'include' });
  app.style.display = 'none';
  loginBox.style.display = 'block';
}

async function loadList() {
  msg.textContent = '';
  const res = await fetch(base + '/testimonials', { credentials: 'include' });
  if (!res.ok) {
    msg.textContent = 'Failed to load testimonials (unauthorized?)';
    return;
  }
  const rows = await res.json();
  const tbody = document.querySelector('#list tbody');
  tbody.innerHTML = '';
  for (const r of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.id}</td><td><input data-id="author-${r.id}" value="${escapeHtml(r.author||'')}"></td><td><input data-id="text-${r.id}" value="${escapeHtml(r.text||'')}"></td><td><button data-del="${r.id}">Delete</button> <button data-save="${r.id}">Save</button></td>`;
    tbody.appendChild(tr);
  }
}

function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }

async function create() {
  const author = document.getElementById('newAuthor').value;
  const text = document.getElementById('newText').value;
  const res = await fetch(base + '/testimonials', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({author,text}), credentials: 'include' });
  if (res.ok) {
    document.getElementById('newAuthor').value = '';
    document.getElementById('newText').value = '';
    loadList();
  } else {
    msg.textContent = 'Failed to create';
  }
}

async function del(id){
  const res = await fetch(base + '/testimonials/' + id, { method: 'DELETE', credentials: 'include' });
  if (res.ok) loadList(); else msg.textContent = 'Delete failed';
}

async function save(id){
  const author = document.querySelector(`[data-id='author-${id}']`).value;
  const text = document.querySelector(`[data-id='text-${id}']`).value;
  const res = await fetch(base + '/testimonials/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({author,text}), credentials: 'include' });
  if (res.ok) loadList(); else msg.textContent = 'Save failed';
}

document.addEventListener('click', (e)=>{
  if (e.target.matches('#loginBtn')) login();
  if (e.target.matches('#logoutBtn')) logout();
  if (e.target.matches('#createBtn')) create();
  if (e.target.matches('[data-del]')) del(e.target.getAttribute('data-del'));
  if (e.target.matches('[data-save]')) save(e.target.getAttribute('data-save'));
});

// try to auto-show app (session may exist)
(async ()=>{
  // attempt to load list to detect session
  const res = await fetch(base + '/testimonials', { credentials: 'include' });
  if (res.ok) {
    loginBox.style.display = 'none'; app.style.display = 'block'; loadList();
  }
})();

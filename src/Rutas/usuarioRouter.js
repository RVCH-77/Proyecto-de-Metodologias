let BASE_URL = ''
let TOKEN = null

function setBaseUrl(url) { BASE_URL = url || '' }
function setToken(token) { TOKEN = token || null }
function authHeaders() {
  const h = { 'Content-Type': 'application/json' }
  if (TOKEN) h['Authorization'] = 'Bearer ' + TOKEN
  return h
}

async function register({ nombre, correo, contrasena }) {
  const r = await fetch(BASE_URL + '/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre, correo, contrasena }) })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function login({ correo, contrasena }) {
  const r = await fetch(BASE_URL + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ correo, contrasena }) })
  const j = await r.json().catch(() => ({}))
  if (r.ok && j.token) { TOKEN = j.token; return j }
  throw j
}

async function saveBio({ biografia }) {
  const r = await fetch(BASE_URL + '/providers/me', { method: 'PUT', headers: authHeaders(), body: JSON.stringify({ biografia }) })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function listSkills() {
  const r = await fetch(BASE_URL + '/providers/skills', { headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function addSkill({ nombre }) {
  const r = await fetch(BASE_URL + '/providers/skills', { method: 'POST', headers: authHeaders(), body: JSON.stringify({ nombre }) })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function deleteSkill({ id }) {
  const r = await fetch(BASE_URL + '/providers/skills/' + id, { method: 'DELETE', headers: authHeaders() })
  if (r.ok) return true
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function listPortfolio() {
  const r = await fetch(BASE_URL + '/providers/portfolio', { headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function addPortfolio({ tipo, url, titulo, descripcion }) {
  const r = await fetch(BASE_URL + '/providers/portfolio', { method: 'POST', headers: authHeaders(), body: JSON.stringify({ tipo, url, titulo, descripcion }) })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function deletePortfolio({ id }) {
  const r = await fetch(BASE_URL + '/providers/portfolio/' + id, { method: 'DELETE', headers: authHeaders() })
  if (r.ok) return true
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function createService({ titulo, descripcion, categoria, precio }) {
  const r = await fetch(BASE_URL + '/services', { method: 'POST', headers: authHeaders(), body: JSON.stringify({ titulo, descripcion, categoria, precio }) })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function publishService({ id }) {
  const r = await fetch(BASE_URL + '/services/' + id + '/publish', { method: 'POST', headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function unpublishService({ id }) {
  const r = await fetch(BASE_URL + '/services/' + id + '/unpublish', { method: 'POST', headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function listPublishedServices() {
  const r = await fetch(BASE_URL + '/services')
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function listMyServices() {
  const r = await fetch(BASE_URL + '/services/mine', { headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function getMe() {
  const r = await fetch(BASE_URL + '/auth/me', { headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

async function getProviderMe() {
  const r = await fetch(BASE_URL + '/providers/me', { headers: authHeaders() })
  if (r.ok) return await r.json()
  throw await r.json().catch(() => ({ error: 'error' }))
}

const UsuarioVM = {
  setBaseUrl,
  setToken,
  register,
  login,
  saveBio,
  listSkills,
  addSkill,
  deleteSkill,
  listPortfolio,
  addPortfolio,
  deletePortfolio,
  createService,
  publishService,
  unpublishService,
  listPublishedServices,
  listMyServices,
  getMe,
  getProviderMe
}

if (typeof window !== 'undefined') { window.UsuarioVM = UsuarioVM }


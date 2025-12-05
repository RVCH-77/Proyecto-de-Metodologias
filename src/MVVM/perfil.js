document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('token')
  if (!token) { window.location.href = '/index.html'; return }
  if (window.UsuarioVM) {
    window.UsuarioVM.setBaseUrl('/Rutas')
    window.UsuarioVM.setToken(token)
  }
  const cont = document.getElementById('services')
  const msgEl = document.getElementById('services-msg')
  if (!cont) return
  try {
    const me = await window.UsuarioVM.getMe()
    const nameEl = document.getElementById('user-name')
    const avatarEl = document.getElementById('avatar')
    if (nameEl && me && me.nombre) nameEl.textContent = me.nombre
    if (avatarEl) {
      const initials = (me && me.nombre ? me.nombre : (me && me.correo ? me.correo.split('@')[0] : ''))
        .split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()
      avatarEl.textContent = initials
    }
    const emailEl = document.getElementById('email')
    if (emailEl && me && me.correo) emailEl.textContent = me.correo
  } catch {}
  try {
    const prov = await window.UsuarioVM.getProviderMe()
    const bioEl = document.getElementById('bio')
    if (bioEl) bioEl.textContent = prov && prov.biografia ? prov.biografia : ''
    const bioInput = document.getElementById('bio-input')
    if (bioInput) bioInput.value = prov && prov.biografia ? prov.biografia : ''
    window.__providerId = prov && prov.id ? prov.id : null
  } catch {}
  try {
    const headers = token ? { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token } : { 'Content-Type': 'application/json' }
    let list = []
    try {
      list = window.UsuarioVM ? await window.UsuarioVM.listMyServices() : []
    } catch (e) {}
    if (!list || !list.length) {
      try {
        const r2 = await fetch('/Rutas/services', { headers })
        const all = r2.ok ? await r2.json() : []
        const pid = window.__providerId
        list = pid ? (all || []).filter(s => s.id_proveedor === pid) : all
      } catch (e) { list = [] }
    }
    if (msgEl) msgEl.textContent = ''
    cont.innerHTML = (list || []).map(s => (
      '<div class="card-simple">'
      + '<h4 style="margin:0 0 10px 0">' + (s.titulo || 'Servicio') + '</h4>'
      + '<p style="margin:0 0 10px 0;color:#555">' + (s.descripcion || '') + '</p>'
      + '<div style="font-weight:bold;color:#6a1b9a">' + ((s.precio != null) ? ('$' + s.precio) : '') + '</div>'
      + '</div>'
    )).join('')
    if (!cont.children.length) cont.innerHTML = '<div class="empty-state"><p>Sin servicios publicados</p></div>'
    const title = document.getElementById('services-title')
    if (title) title.textContent = 'Mis Servicios Activos' + (list && list.length ? ' (' + list.length + ')' : '')
  } catch (e) {
    if (msgEl) msgEl.textContent = 'No se pudieron cargar servicios'
  }
  const logout = document.querySelector('.logout-icon')
  if (logout) {
    logout.addEventListener('click', (e) => {
      e.preventDefault()
      localStorage.removeItem('token')
      if (window.UsuarioVM) window.UsuarioVM.setToken(null)
      window.location.href = '/index.html'
    })
  }
  const bioBtn = document.getElementById('bio-save')
  if (bioBtn) {
    bioBtn.addEventListener('click', async () => {
      const msg = document.getElementById('bio-msg')
      if (msg) msg.textContent = ''
      const bioVal = document.getElementById('bio-input')?.value || ''
      try {
        await window.UsuarioVM.saveBio({ biografia: bioVal })
        const bioEl = document.getElementById('bio')
        if (bioEl) bioEl.textContent = bioVal
        if (msg) msg.textContent = 'Biografía actualizada'
      } catch (e) {
        if (msg) msg.textContent = 'No se pudo guardar'
      }
    })
  }
})

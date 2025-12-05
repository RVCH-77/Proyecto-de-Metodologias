document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form')
  const msg = document.getElementById('msg')
  if (!form) return
  if (window.UsuarioVM) window.UsuarioVM.setBaseUrl('/Rutas')
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (msg) msg.textContent = ''
    const correo = document.getElementById('email')?.value || ''
    const contrasena = document.getElementById('pass')?.value || ''
    if (!correo || !contrasena) { if (msg) msg.textContent = 'Faltan datos'; return }
    try {
      const j = await window.UsuarioVM.login({ correo, contrasena })
      if (j && j.token) {
        localStorage.setItem('token', j.token)
        if (msg) msg.textContent = 'Inicio de sesión correcto'
        window.location.href = '/MVP/inicio_proveedor.html'
      }
    } catch (err) {
      const txt = (err && err.error) ? err.error : 'Credenciales inválidas'
      if (msg) msg.textContent = txt
    }
  })
})

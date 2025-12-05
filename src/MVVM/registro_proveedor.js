document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registro-form')
  const msg = document.getElementById('msg')
  if (!form) return
  if (window.UsuarioVM) window.UsuarioVM.setBaseUrl('')
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    msg.textContent = ''
    const data = Object.fromEntries(new FormData(form).entries())
  try {
    const r = await window.UsuarioVM.register({ nombre: data.nombre, correo: data.correo, contrasena: data.contrasena })
      const l = await window.UsuarioVM.login({ correo: data.correo, contrasena: data.contrasena })
      if (l && l.token) {
        localStorage.setItem('token', l.token)
        window.UsuarioVM.setToken(l.token)
      }
    if (data.biografia) await window.UsuarioVM.saveBio({ biografia: data.biografia })
    msg.textContent = 'Cuenta creada correctamente'
    setTimeout(()=>{ window.location.href = '/index.html' }, 300)
  } catch (err) {
    msg.textContent = (err && err.error) ? err.error : 'Error al registrar'
  }
  })
})

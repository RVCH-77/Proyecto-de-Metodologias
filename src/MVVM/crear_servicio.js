document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token')
  if (!token) { window.location.href = '/index.html'; return }
  if (window.UsuarioVM) {
    window.UsuarioVM.setBaseUrl('/Rutas')
    window.UsuarioVM.setToken(token)
  }
  const form = document.querySelector('form')
  if (!form) return
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const titulo = document.getElementById('titulo')?.value || ''
    const descripcion = document.getElementById('desc')?.value || ''
    const categoria = document.getElementById('categoria')?.value || ''
    const precio = document.getElementById('precio')?.value || ''
    try {
      const r = await window.UsuarioVM.createService({ titulo, descripcion, categoria, precio: Number(precio) })
      if (r && r.id) {
        window.location.href = '/MVP/perfil.html'
      }
    } catch (err) {}
  })
})

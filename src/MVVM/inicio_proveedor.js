document.addEventListener('DOMContentLoaded',()=>{
  if (window.UsuarioVM) {
    window.UsuarioVM.setBaseUrl('/Rutas')
    const t = localStorage.getItem('token')
    if (!t) { window.location.href = '/index.html'; return }
    window.UsuarioVM.setToken(t)
  }
  const logout = document.querySelector('.menu-item.logout')
  if (logout) {
    logout.addEventListener('click', (e) => {
      e.preventDefault()
      localStorage.removeItem('token')
      if (window.UsuarioVM) window.UsuarioVM.setToken(null)
      window.location.href = '/index.html'
    })
  }
})

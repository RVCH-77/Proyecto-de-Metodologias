//llamar los datos del dao

import UsuarioDao from '../Dao/usuarioDao.js'

//crear un usuario
async function crearUsuario({ nombre, correo, contrasena }) {
  const id = await UsuarioDao.crearUsuario({ nombre, correo, contrasena })
  return id
}

// listar usuarios
async function listarUsuarios() {
  const usuarios = await UsuarioDao.listarUsuarios()
  return usuarios
}

// obtener usuario por id
async function obtenerUsuarioPorId(id) {
  const usuario = await UsuarioDao.obtenerUsuarioPorId(id)
  return usuario
}

// obtener usuario por correo
async function obtenerUsuarioPorCorreo(correo) {
  const usuario = await UsuarioDao.obtenerUsuarioPorCorreo(correo)
  return usuario
}

// eliminar usuario
async function eliminarUsuario(id) {
  const eliminado = await UsuarioDao.eliminarUsuario(id)
  return eliminado
}

// actualizar usuario
async function actualizarUsuario(id, data) {
  const actualizado = await UsuarioDao.actualizarUsuario(id, data)
  return actualizado
}

// verificar si el correo existe
async function correoExiste(correo) {
  const existe = await UsuarioDao.correoExiste(correo)
  return existe
}
// marcar usuario como verificado
async function marcarVerificado(id) {
  const verificado = await UsuarioDao.marcarVerificado(id)
  return verificado
}

// verificar si el usuario está verificado
async function verificarUsuario(id) {
  const verificado = await UsuarioDao.verificarUsuario(id)
  return verificado
}

export default {
  crearUsuario,
  listarUsuarios,
  obtenerUsuarioPorId,
  obtenerUsuarioPorCorreo,
  eliminarUsuario,
  actualizarUsuario,
  correoExiste,
  marcarVerificado,
  verificarUsuario
}

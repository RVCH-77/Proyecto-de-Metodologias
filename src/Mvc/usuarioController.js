
// Logica de controladores para usuarios
import UsuarioCqrs from '../Cqrs/usuarioCqrs.js'


async function crearUsuario(req, res) {
  const { nombre, correo, contrasena } = req.body
  if (!nombre || !correo || !contrasena) {
    return res.status(400).json({ error: 'Faltan datos' })
  }
  // verificar si el correo ya existe
  const correoExiste = await UsuarioCqrs.correoExiste(correo)
  if (correoExiste) {
    return res.status(400).json({ error: 'El correo ya está registrado' })
  }
  // crear el usuario
  const id = await UsuarioCqrs.crearUsuario({ nombre, correo, contrasena })
  res.status(201).json({ id, mensaje: 'Usuario creado exitosamente' }) 
}


// Logica de controladores para verificar usuarios
async function verificarUsuario(req, res) {
  const { id } = req.params
  const verificado = await UsuarioCqrs.verificarUsuario(id)
  if (verificado) {
    return res.status(400).json({ error: 'El usuario ya está verificado' })
  }
  // marcar el usuario como verificado
  await UsuarioCqrs.marcarVerificado(id)
  res.status(200).json({ mensaje: 'Usuario verificado exitosamente' })
}

// Logica de controladores para listar usuarios
async function listarUsuarios(req, res) {
  const usuarios = await UsuarioCqrs.listarUsuarios()
  res.status(200).json(usuarios)
}

// Logica de controladores para obtener un usuario por id
async function obtenerUsuarioPorId(req, res) {
  const { id } = req.params
  const usuario = await UsuarioCqrs.obtenerUsuarioPorId(id)
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }
  res.status(200).json(usuario)
}

// Logica de controladores para obtener un usuario por correo
async function obtenerUsuarioPorCorreo(req, res) {
  const { correo } = req.params
  const usuario = await UsuarioCqrs.obtenerUsuarioPorCorreo(correo)
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }
  res.status(200).json(usuario)
}

// Logica de controladores para eliminar un usuario
async function eliminarUsuario(req, res) {
  const { id } = req.params
  const eliminado = await UsuarioCqrs.eliminarUsuario(id)
  if (!eliminado) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }
  res.status(200).json({ mensaje: 'Usuario eliminado exitosamente' })
}

// Logica de controladores para actualizar un usuario
async function actualizarUsuario(req, res) {
  const { id } = req.params
  const { nombre, correo, contrasena } = req.body
  const actualizado = await UsuarioCqrs.actualizarUsuario(id, { nombre, correo, contrasena })
  if (!actualizado) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }
  res.status(200).json({ mensaje: 'Usuario actualizado exitosamente' })
}

// Logica de controladores para verificar si un correo existe
async function correoExiste(req, res) {
  const { correo } = req.params
  const existe = await UsuarioCqrs.correoExiste(correo)
  res.status(200).json({ existe })
}
// Logica de controladores para verificar si un id existe
async function idExiste(req, res) {
  const { id } = req.params
  const existe = await UsuarioCqrs.idExiste(id)
  res.status(200).json({ existe })
}



export default { crearUsuario,
    verificarUsuario,
    listarUsuarios, 
    obtenerUsuarioPorId,
    obtenerUsuarioPorCorreo,
    eliminarUsuario, 
    actualizarUsuario, 
    correoExiste,
    idExiste }

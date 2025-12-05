import { pool } from '../DB/db.js'

export async function crearUsuario({ nombre, correo, contrasena }) {
  const [r] = await pool.query(
    'INSERT INTO usuarios (nombre, correo, contrasena, verificado) VALUES (?,?,?,0)',
    [nombre, correo, contrasena]
  )
  return r.insertId
}

export async function listarUsuarios() {
  const [rows] = await pool.query(
    'SELECT id, nombre, correo, verificado FROM usuarios ORDER BY id DESC'
  )
  return rows
}

export async function obtenerUsuarioPorId(id) {
  const [rows] = await pool.query(
    'SELECT id, nombre, correo, contrasena, verificado FROM usuarios WHERE id=?',
    [id]
  )
  return rows[0] || null
}

export async function obtenerUsuarioPorCorreo(correo) {
  const [rows] = await pool.query(
    'SELECT id, nombre, correo, contrasena, verificado FROM usuarios WHERE correo=?',
    [correo]
  )
  return rows[0] || null
}

export async function actualizarUsuario(id, data) {
  const allowed = ['nombre', 'correo', 'contrasena', 'verificado']
  const fields = []
  const values = []
  for (const k of allowed) {
    if (data[k] !== undefined) {
      fields.push(`${k}=?`)
      values.push(data[k])
    }
  }
  if (!fields.length) return 0
  values.push(id)
  const [r] = await pool.query(
    `UPDATE usuarios SET ${fields.join(', ')} WHERE id=?`,
    values
  )
  return r.affectedRows
}

export async function eliminarUsuario(id) {
  const [r] = await pool.query('DELETE FROM usuarios WHERE id=?', [id])
  return r.affectedRows
}

export async function correoExiste(correo) {
  const [rows] = await pool.query('SELECT id FROM usuarios WHERE correo=?', [correo])
  return rows.length > 0
}

export async function marcarVerificado(id) {
  const [r] = await pool.query('UPDATE usuarios SET verificado=1 WHERE id=?', [id])
  return r.affectedRows
}

export async function verificarUsuario(id) {
  const [rows] = await pool.query('SELECT verificado FROM usuarios WHERE id=?', [id])
  if (!rows.length) return false
  return rows[0].verificado === 1 || rows[0].verificado === true
}

const UsuarioDao = {
  crearUsuario,
  listarUsuarios,
  obtenerUsuarioPorId,
  obtenerUsuarioPorCorreo,
  actualizarUsuario,
  eliminarUsuario,
  correoExiste,
  marcarVerificado,
  verificarUsuario
}

export default UsuarioDao





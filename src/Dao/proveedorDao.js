import { pool } from '../DB/db.js'

export async function obtenerProveedorPorUsuario(idUsuario) {
  const [rows] = await pool.query('SELECT id, id_usuario, biografia FROM proveedores WHERE id_usuario=?', [idUsuario])
  return rows[0] || null
}

export async function crearProveedor(idUsuario, biografia = null) {
  const [r] = await pool.query('INSERT INTO proveedores (id_usuario, biografia) VALUES (?,?)', [idUsuario, biografia])
  return r.insertId
}

export async function actualizarBiografia(idProveedor, biografia) {
  const [r] = await pool.query('UPDATE proveedores SET biografia=? WHERE id=?', [biografia, idProveedor])
  return r.affectedRows
}

const ProveedorDao = {
  obtenerProveedorPorUsuario,
  crearProveedor,
  actualizarBiografia
}

export default ProveedorDao

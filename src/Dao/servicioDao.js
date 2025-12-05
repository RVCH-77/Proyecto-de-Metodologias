import { pool } from '../DB/db.js'

export async function crearServicio({ idProveedor, titulo, descripcion, categoria, precio }) {
  const [r] = await pool.query(
    'INSERT INTO servicios (id_proveedor, titulo, descripcion, categoria, precio) VALUES (?,?,?,?,?)',
    [idProveedor, titulo, descripcion, categoria, precio]
  )
  return r.insertId
}

export async function publicarServicio(idServicio, idProveedor) {
  const [rows] = await pool.query('SELECT id FROM servicios WHERE id=? AND id_proveedor=?', [idServicio, idProveedor])
  return rows.length ? 1 : 0
}

export async function despublicarServicio(idServicio, idProveedor) {
  const [rows] = await pool.query('SELECT id FROM servicios WHERE id=? AND id_proveedor=?', [idServicio, idProveedor])
  return rows.length ? 0 : 0
}

export async function listarPublicados() {
  const [rows] = await pool.query(
    'SELECT s.id, s.titulo, s.descripcion, s.categoria, s.precio, p.id as id_proveedor FROM servicios s JOIN proveedores p ON p.id=s.id_proveedor ORDER BY s.id DESC'
  )
  return rows
}

export async function listarPorProveedor(idProveedor) {
  const [rows] = await pool.query(
    'SELECT s.id, s.titulo, s.descripcion, s.categoria, s.precio, s.id_proveedor FROM servicios s WHERE s.id_proveedor=? ORDER BY s.id DESC',
    [idProveedor]
  )
  return rows
}

const ServicioDao = {
  crearServicio,
  publicarServicio,
  despublicarServicio,
  listarPublicados,
  listarPorProveedor
}

export default ServicioDao

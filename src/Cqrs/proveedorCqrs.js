import ProveedorDao from '../Dao/proveedorDao.js'

async function ensureProveedor(idUsuario, biografia) {
  const prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  if (prov) return prov.id
  const id = await ProveedorDao.crearProveedor(idUsuario, biografia || null)
  return id
}

async function guardarBiografia(idUsuario, biografia) {
  const prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  let provId = prov ? prov.id : null
  if (!provId) provId = await ProveedorDao.crearProveedor(idUsuario, biografia || null)
  else await ProveedorDao.actualizarBiografia(provId, biografia || null)
  return provId
}

export default { ensureProveedor, guardarBiografia }
export async function obtenerProveedor(idUsuario) {
  return await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
}

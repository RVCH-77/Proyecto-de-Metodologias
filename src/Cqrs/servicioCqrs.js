import ServicioDao from '../Dao/servicioDao.js'
import ProveedorDao from '../Dao/proveedorDao.js'
import ProveedorCqrs from '../Cqrs/proveedorCqrs.js'

async function crearServicio({ idUsuario, titulo, descripcion, categoria, precio }) {
  let prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  if (!prov) {
    const provId = await ProveedorCqrs.ensureProveedor(idUsuario, null)
    prov = { id: provId, id_usuario: idUsuario }
  }
  const id = await ServicioDao.crearServicio({ idProveedor: prov.id, titulo, descripcion, categoria, precio })
  return id
}

async function publicarServicio({ idUsuario, idServicio }) {
  const prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  if (!prov) throw new Error('Proveedor no existe')
  return await ServicioDao.publicarServicio(idServicio, prov.id)
}

async function despublicarServicio({ idUsuario, idServicio }) {
  const prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  if (!prov) throw new Error('Proveedor no existe')
  return await ServicioDao.despublicarServicio(idServicio, prov.id)
}

async function listarPublicados() { return await ServicioDao.listarPublicados() }

async function listarPorProveedorUsuario(idUsuario) {
  const prov = await ProveedorDao.obtenerProveedorPorUsuario(idUsuario)
  if (!prov) return []
  return await ServicioDao.listarPorProveedor(prov.id)
}

export default { crearServicio, publicarServicio, despublicarServicio, listarPublicados, listarPorProveedorUsuario }

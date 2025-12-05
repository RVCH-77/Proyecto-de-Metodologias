import express from 'express'
import { auth } from '../middleware/auth.js'
import ServicioCqrs from '../Cqrs/servicioCqrs.js'

const router = express.Router()

// Crear un servicio
router.post('/', auth, async (req, res) => {
  const { titulo, descripcion, categoria, precio } = req.body
  if (!titulo || !descripcion || !categoria || precio === undefined) return res.status(400).json({ error: 'Faltan datos' })
  try {
    const id = await ServicioCqrs.crearServicio({ idUsuario: req.user.id, titulo, descripcion, categoria, precio: Number(precio) })
    res.status(201).json({ id })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Publicar un servicio
router.post('/:id/publish', auth, async (req, res) => {
  try {
    const affected = await ServicioCqrs.publicarServicio({ idUsuario: req.user.id, idServicio: Number(req.params.id) })
    res.json({ publicado: affected > 0 })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Despublicar un servicio
router.post('/:id/unpublish', auth, async (req, res) => {
  try {
    const affected = await ServicioCqrs.despublicarServicio({ idUsuario: req.user.id, idServicio: Number(req.params.id) })
    res.json({ publicado: affected === 0 })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Listar servicios publicados
router.get('/', async (req, res) => {
  try {
    const items = await ServicioCqrs.listarPublicados()
    res.json(items)
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Listar servicios de un proveedor
router.get('/mine', auth, async (req, res) => {
  try {
    const items = await ServicioCqrs.listarPorProveedorUsuario(req.user.id)
    res.json(items)
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})

export default router

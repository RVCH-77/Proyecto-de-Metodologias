import express from 'express'
import { auth } from '../middleware/auth.js'
import ProveedorCqrs, { obtenerProveedor } from '../Cqrs/proveedorCqrs.js'

const router = express.Router()

// Es: Actualizar biografía
router.put('/me', auth, async (req, res) => {
  const { biografia } = req.body
  try {
    const idProv = await ProveedorCqrs.guardarBiografia(req.user.id, biografia || null)
    res.json({ id_proveedor: idProv })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})

// Esto es: Obtener biografía
router.get('/me', auth, async (req, res) => {
  try {
    const prov = await obtenerProveedor(req.user.id)
    if (!prov) return res.json({ id: null, biografia: null })
    res.json({ id: prov.id, biografia: prov.biografia || null })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})

export default router

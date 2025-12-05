import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import UsuarioCqrs from '../Cqrs/usuarioCqrs.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()
// Esto es: Registrar usuario
router.post('/register', async (req, res) => {
  const { nombre, correo, contrasena } = req.body
  if (!nombre || !correo || !contrasena) return res.status(400).json({ error: 'Faltan datos' })
  try {
    const existe = await UsuarioCqrs.correoExiste(correo)
    if (existe) return res.status(400).json({ error: 'El correo ya está registrado' })
    const hash = await bcrypt.hash(contrasena, 10)
    const id = await UsuarioCqrs.crearUsuario({ nombre, correo, contrasena: hash })
    res.status(201).json({ id })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Esto es: Iniciar sesión
router.post('/login', async (req, res) => {
  const { correo, contrasena } = req.body
  if (!correo || !contrasena) return res.status(400).json({ error: 'Faltan datos' })
  try {
    const user = await UsuarioCqrs.obtenerUsuarioPorCorreo(correo)
    if (!user) return res.status(401).json({ error: 'Credenciales inválidas' })
    const ok = await bcrypt.compare(contrasena, user.contrasena)
    if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' })
    const token = jwt.sign({ id: user.id, nombre: user.nombre }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '2h' })
    res.json({ token })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})
// Esto es: Obtener información de usuario
router.get('/me', auth, async (req, res) => {
  try {
    const u = await UsuarioCqrs.obtenerUsuarioPorId(req.user.id)
    if (!u) return res.json({ id: req.user.id, nombre: req.user.nombre })
    res.json({ id: u.id, nombre: u.nombre, correo: u.correo })
  } catch (e) { res.status(500).json({ error: 'Error de servidor' }) }
})

export default router

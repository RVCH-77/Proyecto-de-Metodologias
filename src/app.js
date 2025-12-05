import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { pool } from './DB/db.js'
import authRouter from './Rutas/authRouter.js'
import providersRouter from './Rutas/providersRouter.js'
import servicesRouter from './Rutas/servicesRouter.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname)))

app.get('/health', async (req, res) => {
  try {
    const conn = await pool.getConnection()
    await conn.query('SELECT 1')
    conn.release()
    res.json({ status: 'ok' })
  } catch (e) {
    res.status(500).json({ status: 'error' })
  }
})

app.use('/auth', authRouter)
app.use('/providers', providersRouter)
app.use('/services', servicesRouter)

app.use('/Rutas/auth', authRouter)
app.use('/Rutas/providers', providersRouter)
app.use('/Rutas/services', servicesRouter)

app.get('/Rutas/usuarioViewModel.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'Rutas', 'usuarioViewModel.js'))
})

app.get('/MVVM/registro_proveedor.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'MVVM', 'registro_proveedor.js'))
})

app.get('/registro_proveedor.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'MVP', 'registro_proveedor.html'))
})

const port = process.env.PORT || 3000
app.listen(port)

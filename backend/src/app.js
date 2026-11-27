const express = require('express')
const cors = require('cors')
const contactRoutes = require('./routes/contact.routes')

const app = express()

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5170',
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
)

app.use(express.json({ limit: '25kb' }))
app.use(express.urlencoded({ extended: false, limit: '25kb' }))

app.get('/api/health', (req, res) => {
  res.json({ success: true, service: 'kaax-contact-api' })
})

app.use('/api/contact', contactRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada.' })
})

app.use((err, req, res, next) => {
  console.error('[api] Error no controlado:', err && err.stack ? err.stack : err)
  res.status(500).json({ success: false, message: 'Error interno del servidor.' })
})

module.exports = app

const { sendContact } = require('../services/email.service')

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const handleContact = async (req, res) => {
  const { name, email, subject, message } = req.body || {}

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'Completa todos los campos obligatorios.' })
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ success: false, message: 'El correo electrónico no es válido.' })
  }

  try {
    const info = await sendContact({ name, email, subject, message })
    return res.status(200).json({ success: true, message: 'Mensaje enviado correctamente.', id: info?.messageId })
  } catch (error) {
    console.error('[contact] Error al enviar el mensaje:', error?.message || error)
    return res.status(500).json({ success: false, message: 'No fue posible enviar tu mensaje. Inténtalo nuevamente.' })
  }
}

module.exports = { handleContact }

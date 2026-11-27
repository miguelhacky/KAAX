const { getTransporter } = require('../config/gmail')
const { renderTemplate } = require('./render')

const sendContact = async ({ name, email, subject, message }) => {
  const transporter = getTransporter()
  const siteName = 'K’áax'
  const receivedAt = new Date().toISOString()

  const contactMail = {
    from: { name: siteName, address: process.env.GMAIL_USER },
    to: { name: siteName, address: process.env.GMAIL_USER },
    replyTo: { name: name, address: email },
    subject: `Nuevo mensaje de contacto — K’áax | ${subject}`,
    html: renderTemplate('contact-email.html', { name, email, subject, message, date: receivedAt }),
    text: [
      'Nuevo mensaje recibido desde la página web de K’áax.',
      '',
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Asunto: ${subject}`,
      `Mensaje: ${message}`,
      `Fecha de recepción: ${receivedAt}`,
      '',
      '— Enviado desde kaax.mx',
    ].join('\n'),
  }

  const info = await transporter.sendMail(contactMail)

  const autoReplyMail = {
    from: { name: siteName, address: process.env.GMAIL_USER },
    to: { name: name, address: email },
    subject: 'Hemos recibido tu mensaje — K’áax',
    html: renderTemplate('auto-reply.html', { name }),
    text: [
      `Hola, ${name}.`,
      '',
      '¡Gracias por ponerte en contacto con K’áax!',
      '',
      'Hemos recibido correctamente tu mensaje y agradecemos tu interés en nuestra empresa',
      'y en nuestra propuesta de innovación alimentaria.',
      '',
      'Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo lo antes posible.',
      '',
      'K’áax — Más proteína en cada bocado.',
    ].join('\n'),
  }

  await transporter.sendMail(autoReplyMail)

  return info
}

module.exports = { sendContact }

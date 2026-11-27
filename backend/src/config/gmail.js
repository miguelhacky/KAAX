const nodemailer = require('nodemailer')
require('dotenv').config()

const createGmailTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      type: 'OAuth2',
      user: process.env.GMAIL_USER,
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    },
  })

let cachedTransporter = null

const getTransporter = () => {
  if (!cachedTransporter) cachedTransporter = createGmailTransporter()
  return cachedTransporter
}

module.exports = { createGmailTransporter, getTransporter }

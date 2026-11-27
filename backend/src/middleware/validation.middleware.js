const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const REQUIRED_FIELDS = ['name', 'email', 'subject', 'message']

const body = (req, res, next) => {
  const source = req.body || {}
  const clean = (value) =>
    typeof value === 'string' ? value.trim().slice(0, 8000) : ''

  req.body = {
    name: clean(source.name),
    email: clean(source.email),
    subject: clean(source.subject),
    message: clean(source.message),
  }
  next()
}

const validation = (req, res, next) => {
  const values = req.body || {}
  const errors = {}

  if (REQUIRED_FIELDS.some((field) => !values[field] || values[field].length < 2)) {
    errors.form = 'Completa todos los campos obligatorios.'
  }
  if (values.email && !EMAIL_PATTERN.test(values.email)) {
    errors.email = 'El correo electrónico no es válido.'
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors })
  }

  next()
}

module.exports = { body, validation, EMAIL_PATTERN, REQUIRED_FIELDS }

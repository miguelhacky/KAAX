const { readFileSync } = require('node:fs')
const path = require('node:path')

const templatesDir = path.join(process.cwd(), 'src', 'templates')

const renderTemplate = (file, data) => {
  const template = readFileSync(path.join(templatesDir, file), 'utf8')
  return template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (match, key) => data[key] ?? '')
}

module.exports = { renderTemplate }

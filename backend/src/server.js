const app = require('./app')

const PORT = process.env.PORT || 8080

app.listen(PORT, () => {
  console.log(`[kaax-api] Servidor de contactos escuchando en el puerto ${PORT}`)
})

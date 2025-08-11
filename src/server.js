const app = require('./app.js')
const http = require('http')
const {BASE_PORT, BASE_URL} = require('./urls')
// const fs = require('fs')

// try {
//   const privateKey = fs.readFileSync(
//       '/etc/letsencrypt/live/app.iotew.com.br/privkey.pem',
//       'utf8')
//   const certificate = fs.readFileSync(
//       '/etc/letsencrypt/live/app.iotew.com.br/fullchain.pem',
//       'utf8')

//   const credentials = {
//     key: privateKey,
//     cert: certificate,
//   }

//   const httpsServer = https.createServer(credentials, app)
//   httpsServer.listen(BASE_PORT, BASE_URL, () => {
//     console.log('running on:', BASE_PORT)
//   })
// } catch (error) {
//   console.error('Erro ao configurar o servidor HTTPS:', error)
// }
const httpServer = http.createServer(app)
httpServer.listen(BASE_PORT, () => {
  console.log('Servidor HTTP rodando em:', BASE_PORT)
  console.log(`Acesse em: http://localhost:${BASE_PORT}`)
})
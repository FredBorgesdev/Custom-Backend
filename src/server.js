const app = require("./app.js")
const https = require("https")
const { BASE_PORT } = require("./urls")
const fs = require('fs')

try {
  const privateKey = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/privkey.pem', 'utf8')
  const certificate = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/cert.pem', 'utf8')

  const credentials = {
    key: privateKey,
    cert: certificate,
  }

  const httpsServer = https.createServer(credentials, app)
  httpsServer.listen(BASE_PORT, () => {
    console.log('Server port: ' + BASE_PORT)
    console.log('Server: ' + httpsServer.address())
  })
} catch (error) {
  console.error('Erro ao configurar o servidor HTTPS:', error)
}

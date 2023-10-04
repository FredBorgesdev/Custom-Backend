const app = require("./app.js")
const https = require("https")
const { BASE_PORT, BASE_URL } = require("./urls")
const fs = require('fs')

try {
  const privateKey = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/privkey.pem', 'utf8')
  const certificate = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/fullchain.pem', 'utf8')

  const credentials = {
    key: privateKey,
    cert: certificate,
  }

  const httpsServer = https.createServer(credentials, app)
  httpsServer.listen(BASE_PORT, BASE_URL, () => {
    console.log('Server port: ' + BASE_PORT)
    const serverAddress = httpsServer.address();
    const ipAddress = serverAddress.address;
    const port = serverAddress.port;

    console.log(`Server is running at https://${ipAddress}:${port}`);
  })
} catch (error) {
  console.error('Erro ao configurar o servidor HTTPS:', error)
}

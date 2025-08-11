const app = require('./app.js')
const https = require('http')
const {BASE_PORT, BASE_URL} = require('./urls')
const fs = require('fs')

?

  const httpsServer = https.createServer(credentials, app)
  httpsServer.listen(BASE_PORT, BASE_URL, () => {
    console.log('running on:', BASE_PORT)
  })
} catch (error) {
  console.error('Erro ao configurar o servidor HTTPS:', error)
}

const app = require("./app.js")
const https = require("https")
const { BASE_PORT, BASE_API } = require("./urls")
const fs = require('fs');


const privateKey = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/fullchain1.pem', 'utf8');
const certificate = fs.readFileSync('/etc/letsencrypt/live/app.iotew.com.br/privkey1.pem', 'utf8');

const credentials = {
    key: privateKey,
    cert: certificate,
};
console.log(credentials)

const httpsServer = https.createServer(credentials, app)
httpsServer.listen(BASE_PORT, () => {
  console.log('Server port:' + BASE_PORT)
}) 

const app = require("./app.js")
const https = require("https")
const { BASE_PORT, BASE_API } = require("./urls")
const fs = require('fs');


const privateKey = fs.readFileSync('C:/Certbot/archive/srv.iotew.com.br/privkey1.pem', 'utf8');
const certificate = fs.readFileSync('C:/Certbot/archive/srv.iotew.com.br/cert1.pem', 'utf8');

const credentials = {
    key: privateKey,
    cert: certificate,
};
const httpsServer = https.createServer(credentials, app)
httpsServer.listen(BASE_PORT, BASE_API, () => {
    console.log('Server port:' + BASE_PORT)
    console.log(httpsServer.address())
}) 

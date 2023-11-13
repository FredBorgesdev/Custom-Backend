const routes = require('./routes')
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const {BASE_API} = require('./urls')
const logger = require('./app/middleware/logs')
const auth = require('./app/middleware/auth')
require('./database')

class App {
  constructor() {
    this.server = express()
    this.server.use(
        cors({
          origin: '*',
          methods: ['GET', 'POST'],
          headers: ['Authorization', 'Content-Type'],
        }),
    )
    this.middlewares()
    this.routes()
  }
  middlewares() {
    this.server.use(bodyParser.json({limit: '15mb'}))
    this.server.use(bodyParser.urlencoded({extended: true, limit: '15mb'}))
    this.server.use(express.json())
    this.server.use(logger)
    this.server.use(auth)
    this.server.use(auth)
  }

  routes() {
    this.server.set('base_url', BASE_API)
    this.server.use(BASE_API, routes)
  }
}
module.exports = new App().server

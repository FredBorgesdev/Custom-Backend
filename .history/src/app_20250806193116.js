const routes = require('./routes')
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const {BASE_API} = require('./urls')
const logger = require('./app/middleware/logs')
const auth = require('./app/middleware/auth')
const {errorMiddleware} = require('./app/middleware/CustomErrors')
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
    this.server.use(express.json({limit: '10mb'}))
    this.server.use(express.urlencoded({limit: '10mb',
      type: 'application/x-www-form-urlencoded', extended: true}))
    this.server.use(morgan(':method :date[web] :url :status'))
    this.server.use(logger)
    this.server.use(auth)
    this.server.use(errorMiddleware)
  }

  routes() {
    this.server.set('base_url', BASE_API)
    this.server.use(BASE_API, routes)
    this.server.get('/', (req, res) => {
      res.status(200).json({message: 'Bem vindo a IoTew API'  '})
    })
  }
}
module.exports = new App().server

const routes = require('./routes');
const express = require('express');
const cors = require('cors')
const { BASE_API } = require('./urls')
const { setupTokenMiddleware } = require('./app/middleware/auth'); // Importa as funções do arquivo auth.js

class App {
  constructor() {
    this.server = express()
    this.server.use(cors({
      origin: '*',
      methods: ['GET', 'POST'],
      headers: ['X-Authorization', 'Content-Type']
    }))
    this.middlewares()
    this.routes()
  }
  middlewares() {
    this.server.use(express.json());
    //this.server.use(setupTokenMiddleware()); // Usa o middleware de token
  }

  routes() {
    this.server.set('base_url', BASE_API)
    this.server.use(BASE_API, routes);
  }
}
module.exports = new App().server;

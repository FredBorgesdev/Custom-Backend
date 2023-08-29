const routes = require('./routes');
const express = require('express');
const cors = require('cors')
const url = require('./urls')

class App {
  constructor(){
    this.server = express()
    this.server.use(cors({
      origin: '*',
      methods: ['GET', 'POST'],
      headers: ['Authorization', 'Content-Type']}))
    this.middlewares()
    this.routes()
  }
  middlewares() {
    this.server.use(express.json());
  }

  routes(){
    this.server.set('base',url.BASE_API)
    this.server.use(url.BASE_API,routes);
  }
}
module.exports = new App().server;

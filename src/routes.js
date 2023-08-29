const controller = require("./app/controller/controller")
const endpoint = require("./urls")

const route = require("express").Router
const routes = new route

routes.get("/", (req, res) => {
  return res.status(200).json("working!");
});

routes.post(endpoint.REPORT, (req, res) => controller.report(req, res));


module.exports = routes

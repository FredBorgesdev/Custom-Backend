
const controller = require("./app/controller/controller")
const { REPORT } = require("./urls")
const validator = require("./app/validators/ReportRequestValidate")
const route = require("express").Router
const routes = new route

routes.get("/", (req, res) => {
  return res.status(200).json("working!")
})

routes.post(REPORT, validator, (req, res) => controller.report(req, res))

routes.get()


module.exports = routes

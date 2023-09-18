const controller = require("./app/controller/controller")
const url = require("./urls")
const validator = require("./app/validators/ReportValidator")

const route = require("express").Router
const routes = new route

routes.get("/", (req, res) => {
  return res.status(200).json("working!");
});

routes.post(url.REPORT, validator, (req, res) => controller.report(req, res));


module.exports = routes

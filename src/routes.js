<<<<<<< Updated upstream
const controller = require("./app/controller")
const endpoint = require("./urls")
=======
const controller = require("./app/controller/controller")
const {REPORT} = require("./urls")
const validator = require("./app/validators/ReportRequestValidate")
>>>>>>> Stashed changes

const route = require("express").Router
const routes = new route

routes.get("/", (req, res) => {
  return res.status(200).json("working!");
});

<<<<<<< Updated upstream
routes.post(endpoint.REPORT, (req, res) =>  controller.report(req,res));
=======
routes.post(REPORT, validator, (req, res) => controller.report(req, res));
>>>>>>> Stashed changes


module.exports = routes

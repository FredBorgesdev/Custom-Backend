
const reportController = require("./app/controller/ReportController")
const { REPORT, MQTT_URL } = require("./urls")
const validator = require("./app/validators/ReportRequestValidate")
const route = require("express").Router
const routes = new route
const mqttController = require("./app/controller/MQTTController");

routes.get("/", (req, res) => {
  return res.status(200).json("working!")
})

routes.post(REPORT, validator, (req, res) => reportController.report(req, res));

routes.post(MQTT_URL, (req, res) => mqttController.publishTelemetry(req, res));


module.exports = routes

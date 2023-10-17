
const reportController = require("./app/controller/ReportController")
const { REPORT, MQTT_URL } = require("./urls")
const reportValidator = require("./app/validators/ReportRequestValidate")
const route = require("express").Router
const routes = new route
const mqttController = require("./app/controller/MQTTController");
const mqttValidator = require("./app/validators/MQTTRequestValidator");

routes.get("/", (req, res) => {
  return res.status(200).json("working!")
})

routes.post(REPORT.GENERATE, reportValidator, (req, res) => reportController.report(req, res));

routes.post(MQTT_URL, mqttValidator, (req, res) => mqttController.publishTelemetry(req, res));


module.exports = routes

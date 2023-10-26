const Route = require('express').Router
const routes = new Route
const { REPORT, PROTOTYPE, MQTT_URL } = require('./urls')

const reportController = require('./app/controller/ReportController')

const reportValidator = require('./app/validators/ReportRequestValidate')

const prototypeController = require('./app/controller/PrototypeController')
const prototypeValidator = require('./app/validators/PrototypeRequestValidate')

const mqttController = require('./app/controller/MQTTController')
const mqttValidator = require('./app/validators/MQTTRequestValidator')

routes.get('/', (req, res) => res.status(200).json('working!'))

routes.post(REPORT.GENERATE, reportValidator, 
    (req, res) => reportController.report(req, res))

routes.post(PROTOTYPE.PAYLOAD, prototypeValidator, 
    (req, res) => prototypeController.getData(req, res))

routes.post(MQTT_URL, mqttValidator, 
    (req, res) => mqttController.publishTelemetry(req, res))


module.exports = routes

const Route = require('express').Router
const routes = new Route
const {REPORT, REGISTER_DATA, MQTT_URL, PROTOTYPE_HOOK} = require('./urls')

const reportController = require('./app/controller/ReportController')

const reportValidator = require('./app/validators/ReportRequestValidate')

const registerDataController = require('./app/controller/PrototypeController')
const registerDataValidator = require('./app/validators/RegisteDataRequestValidate')

const mqttController = require('./app/controller/MQTTController')
const mqttValidator = require('./app/validators/MQTTRequestValidator')

const prototypeHookController = require('./app/controller/HookController')
const prototypeHookValidator = require('./app/validators/PrototypeHookValidator')


routes.get('/', (req, res) => res.status(200).json('working!'))

routes.post(REPORT.GENERATE, reportValidator,
    (req, res) => reportController.report(req, res))

routes.post(REGISTER_DATA.PAYLOAD, registerDataValidator,
    (req, res) => registerDataController.getData(req, res))

routes.post(MQTT_URL, mqttValidator,
    (req, res) => mqttController.publishTelemetry(req, res))

routes.post(PROTOTYPE_HOOK.API_HOOK,prototypeHookValidator,
    (req,res) => prototypeHookController.publish(req,res))

module.exports = routes

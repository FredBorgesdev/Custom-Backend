const mqtt = require('mqtt')
const strings = require('../../res/strings')
const configs = require('../../config/configs')
const {InternalServerError} = require('../middleware/CustomErrors')

class MQTTService {
  constructor() {
    // Iotew's MQTT server URL
    this.brokerUrl = 'mqtt://mqtt.iotew.com.br:1884'

    // Client instance (handler)
    this.client = mqtt.connect(this.brokerUrl, {
      username: configs.MQTT_SERVICE_USER,
      password: configs.MQTT_SERVICE_PASSWORD,
    })

    try {
      // Connect the client when the instance is created
      this.client.on('connect', () => {
        console.warn(strings.successMessages.mqttConnectionSuccess)
      })

      // Handle errors
      this.client.on('error', (err) => {
        throw new InternalServerError()
      })
    } catch (err) {
      throw err
    }
  }

  async publishTelemetry(topic, message, res) {
    return new Promise((resolve, reject) => {
      // Check if the client is connected
      if (!this.client.connected) {
        res.status(500).json({
          error: strings.errorMessages.mqttConnectionError,
          message: 'Client is not connected!',
        })
        reject(
            new InternalServerError(strings.errorMessages.mqttConnectionError),
        )
        return
      }

      this.client.publish(topic, message, {qos: 1}, (err) => {
        if (err) {
          res.status(500).json({
            error: strings.errorMessages.mqttPublicationError,
            message: err.message,
          })
          reject(
              new InternalServerError(
                  strings.errorMessages.mqttPublicationError),
          )
        } else {
          res
              .status(201)
              .json({message: strings.successMessages.mqttPublicationSuccess})
          resolve()
        }
      })
    })
  }
}

module.exports = new MQTTService()

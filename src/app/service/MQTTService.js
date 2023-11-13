const mqtt = require('mqtt')
const strings = require('../../res/strings')
const configs = require('../../config/configs')
const {
  UnidentifiedError,
  InternalServerError,
} = require('../middleware/CustomErrors')

class MQTTService {
  constructor() {
    // Iotew's MQTT server URL
    this.brokerUrl = 'mqtt://mqtt.iotew.com.br:1884'

    // Client instance (handler)
    this.client = mqtt.connect(this.brokerUrl, {
      username: configs.MQTT_SERVICE_USER,
      password: configs.MQTT_SERVICE_PASSWORD,
    })

    // Reconnection attempt counter
    this.reconnectAttempts = 0

    this.setupEventHandlers()
  }

  setupEventHandlers() {
    try {
      // Connect the client when the instance is created
      this.client.on('connect', () => {
        console.log('Conectado ao broker MQTT.')
        // Reset the reconnection attempt counter on successful connection
        this.reconnectAttempts = 0
      })

      // Handle errors
      this.client.on('error', (err) => {
        throw new UnidentifiedError(err.status, err.message)
      })

      // Handle offline event
      this.client.on('offline', () => {
        console.log('Desconectado do broker MQTT. Tentando reconectar...')
        if (this.reconnectAttempts < 5) {
          this.reconnectAttempts++
          setTimeout(() => {
            this.client.reconnect()
          }, 60000 * 5)
        } else {
          throw new InternalServerError(strings.mqttReconnectionLimitError)
        }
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

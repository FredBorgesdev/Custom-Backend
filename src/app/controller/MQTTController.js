const mqtt = require("mqtt");

class MQTTController {
  constructor() {
    // Iotew's MQTT server URL
    this.brokerUrl = "mqtt://mqtt.iotew.com.br:1884";

    // Client instance (handler)
    this.client = mqtt.connect(this.brokerUrl, {
      username: "iotewapi",
      password: "Iotew@2021"
    });

    // Connect the client when the instance is created
    this.client.on("connect", () => {
      console.log("Conectado ao broker MQTT.");
    });

    // Handle errors
    this.client.on("error", (err) => {
      console.error("Erro na conexão ao broker MQTT:", err.message);
    });
  }

  async publishTelemetry(req, res) {
    return new Promise((resolve, reject) => {
      // Check if the client is connected
      if (!this.client.connected) {
        console.error("O client MQTT não está conectado!");
        res.status(500).send("Falha ao publicar dados!");
        reject(new Error("O client MQTT não está conectado!"));
        return;
      }

      const payload = req.body;

      const payloadDevice = payload.device;
      const payloadData = payload.payloadData;

      // Custom "system" telemetric topic
      const telemetryTopic = `itw/${payloadDevice}/system`;

      // System message (payload)
      let message = "[";
      for (let i = 0; i < payloadData.length; i++) {
        if (payloadData[i].inputType !== "" || payloadData[i].inputData !== "") {
          message += `{"payloadData": "${payloadData[i].inputType}", "value": "${payloadData[i].inputData}"}`;
          if (i !== payloadData.length - 1) {
            message += ",";
          }
        }
      }
      message += "]";

      this.client.publish(
        telemetryTopic,
        message,
        { qos: 1 },
        (err) => {
          if (err) {
            console.error(err.message);
            res.status(500).send("Falha ao publicar dados!");
            reject(err);
          } else {
            res.status(201).send("Dados publicados com sucesso!");
            resolve();
          }
        }
      );
    });
  }
}

module.exports = new MQTTController();

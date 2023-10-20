const mqttService = require("../service/MQTTService");
const strings = require("../../res/strings");

class MQTTController {

  createMessage(req){
    // Data variables
    const payload = req.body;
    const payloadData = payload.payloadData;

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

    return message;
  }

  createTopic(req){
    // Data variables    
    const payload = req.body;
    const payloadDevice = payload.device;

    // Custom "system" telemetric topic
    const telemetryTopic = `itw/${payloadDevice}/system`;

    return telemetryTopic;
  }

  async publishTelemetry(req, res) {
    const topic = this.createTopic(req);
    const message = this.createMessage(req);

    try {
      mqttService.publishTelemetry(topic, message);
    } catch (err){

    }
  }
}

module.exports = new MQTTController();

const mqttService = require("../service/MQTTService");
const { InternalServerError } = require("../middleware/CustomErrors");

class MQTTController {

  createMessage(req){
    // Data variables
    const payload = req.body;
    const payloadData = payload.payloadData;

    // System message (payload)
    let message = "[";
    for (let i = 0; i < payloadData.length; i++) {
      if (payloadData[i].inputType !== "" || payloadData[i].inputData !== "") {
        message += `{"dataType": "${payloadData[i].inputType}", "value": "${payloadData[i].inputData}", "unit": "${payloadData[i].inputUnit}"}`;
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
      mqttService.publishTelemetry(topic, message, res);
    } catch (err){
      throw InternalServerError();
    }
  }
}

module.exports = new MQTTController();

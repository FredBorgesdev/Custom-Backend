const utils = require("../../utils");
const { emailServiceStrings } = require("../../res/strings")
const pdfUtils = require("../pdf_create");
const service = require('../service/ReportService');
const emailService = require("../service/EmailService");
const reqModel = require("../models/ReportRequest");
const { errorMessages } = require("../../res/strings");

class ReportController {
  async report(req, res) {
    const fileName = "report_" + utils.currentTime().replace(/\//g, "-") + ".pdf";

    res.setHeader('Content-disposition', `inline filename="${fileName}"`);
    res.setHeader('Content-type', 'application/pdf');
    try {
      const reqmodel = new reqModel(
        req.body.id,
        utils.addToTimestamp(req.body.startTs, "06:00:00"),
        utils.addToTimestamp(req.body.endTs, "23:59:59"),
        req.body.sensor,
        req.body.customer,
        req.body.field,
        req.body.crmv,
        req.body.supervisor,
        req.body.token
      );

      let temperature = "";
      temperature = await service.fetchTemperature(
        reqmodel.id,
        reqmodel.startTs,
        reqmodel.endTs,
        reqmodel.sensor,
        reqmodel.token,
        res
      );

      temperature = await service.fetchTemperature(reqmodel.id, reqmodel.startTs, reqmodel.endTs, reqmodel.sensor, reqmodel.token);
      await service.postReport(reqmodel.id, reqmodel.startTs, reqmodel.endTs, reqmodel.sensor, reqmodel.token);

      const reportPDF = await pdfUtils.create(temperature, reqmodel, res);

      // Email data variables
      const recipient = req.body.recipient;
      const subject = emailServiceStrings.reportEmailSubject;
      const message =  emailServiceStrings.reportEmailMessage + utils.currentTime() + ".";
      const attachments = [
        {
          filename: fileName,
          content: reportPDF,
        },
      ];

      // Email service call
      emailService.sendEmail(recipient, subject, message, attachments);
    } catch (error) {
      res.status(500).json({
        error: errorMessages.internalServerError,
        message: error.message,
      });
    }
  }
}
module.exports = new ReportController()


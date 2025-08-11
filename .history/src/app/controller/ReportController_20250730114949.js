const utils = require('../utils/report')
const {emailServiceStrings} = require('../../res/strings')
const pdfUtils = require('../pdf_create')
const service = require('../service/ReportService')
const mailer = require('../Mailer')
const ReqModel = require('../models/ReportRequest')
const {UnidentifiedError}= require('../middleware/CustomErrors')

class ReportController {
  async report(req, res) {
    const fileName = 'report_' +
      utils.currentTime().replace(/\//g, '-') + '.pdf'

    // res.setHeader('Content-disposition', `inline filename='${fileName}'`)
    // res.setHeader('Content-type', 'application/pdf')

    try {
      const authHeader = req.headers.authorization
      const [, token] = authHeader.split(' ')

      const reqmodel = new ReqModel(
          req.body.id,
          utils.addToTimestamp(req.body.startTs, '06:00:00'),
          utils.addToTimestamp(req.body.endTs, '23:59:59'),
          req.body.sensor,
          req.body.customer,
          req.body.field,
          req.body.crmv,
          req.body.supervisor,
          req.body.image,
          token)

      let temperature = ''
      temperature = await service.fetchTemperature(
          reqmodel.id,
          reqmodel.startTs,
          reqmodel.endTs,
          reqmodel.sensor,
          token)

      await service.postReport(reqmodel.id, reqmodel.startTs,
          reqmodel.endTs, reqmodel.sensor, token)

      const reportPDF = await pdfUtils.create(temperature, reqmodel, res)

      if (req.body.email) {
        this._emailHandler(fileName, reportPDF, req.body.email)
      }
    } catch (error) {
      if (!res.headersSent) {
        return res.status(error.status || 500).json({ error: error.message || 'Erro interno' })
      } else {
        console.error('Erro após resposta já ter sido enviada:', error)
      }
    }


  _emailHandler(fileName, pdf, email) {
    try {
      // Email data variables
      const message = emailServiceStrings.reportEmailMessage +
    utils.currentTime() + '.'

      const attachments = [
        {
          filename: fileName,
          content: pdf,
        },
      ]

      // Mailer call
      mailer.sendEmail(
          email,
          emailServiceStrings.reportEmailSubject,
          message,
          attachments)
    } catch (error) {
      throw error
    }
  }
}
module.exports = new ReportController()


const utils = require('../../utils')
<<<<<<< HEAD
const {emailServiceStrings} = require('../../res/strings')
const pdfUtils = require('../pdf_create')
const service = require('../service/ReportService')
const mailer = require('../Mailer')
=======
const pdfUtils = require('../pdf_create')
const service = require('../service/ReportService')
>>>>>>> develop
const ReqModel = require('../models/ReportRequest')

class ReportController {
  async report(req, res) {
<<<<<<< HEAD
    const fileName = 'report_' +
      utils.currentTime().replace(/\//g, '-') + '.pdf'

    res.setHeader('Content-disposition', `inline filename='${fileName}'`)
=======
    const fileName = 'report_' + utils.currentTime()
        .replace(/\//g, '-') + '.pdf'

    res.setHeader('Content-disposition', `inline filename="${fileName}"`)
>>>>>>> develop
    res.setHeader('Content-type', 'application/pdf')
    try {
      const authHeader = req.headers.authorization
      const [, token] = authHeader.split(' ')

<<<<<<< HEAD
      const reqmodel = new ReqModel(
          req.body.id,
          utils.addToTimestamp(req.body.startTs, '06:00:00'),
          utils.addToTimestamp(req.body.endTs, '23:59:59'),
          req.body.sensor,
=======
      const reqmodel = new ReqModel(req.body.id,
          utils.addToTimestamp(req.body.startTs, '06:00:00'),
          utils.addToTimestamp(req.body.endTs, '23:59:59'),
>>>>>>> develop
          req.body.customer,
          req.body.field,
          req.body.crmv,
          req.body.supervisor,
          token)

<<<<<<< HEAD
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
        // Email data variables
        const message = emailServiceStrings.reportEmailMessage +
          utils.currentTime() + '.'

        const attachments = [
          {
            filename: fileName,
            content: reportPDF,
          },
        ]

        // Mailer call
        mailer.sendEmail(
            req.body.email,
            emailServiceStrings.reportEmailSubject,
            message,
            attachments)
      }
    } catch (error) {
      res.status(error.status).json({error: error.message})
=======
      let data = ''

      data = await service.fetchTemperature(reqmodel.id, reqmodel.startTs,
          reqmodel.endTs, reqmodel.sensor, reqmodel.token)
      await service.postReport(reqmodel.id, reqmodel.startTs, reqmodel.endTs,
          reqmodel.sensor, reqmodel.token)
      await pdfUtils.create(data, reqmodel, res)
    } catch (error) {
      throw error
>>>>>>> develop
    }
  }
}
module.exports = new ReportController()


const utils = require('../../utils')
const {emailServiceStrings} = require('../../res/strings')
const pdfUtils = require('../pdf_create')
const service = require('../service/ReportService')
const mailer = require('../Mailer')
const ReqModel = require('../models/ReportRequest')

class ReportController {
  async report(req, res) {
    const fileName = 'report_' +
      utils.currentTime().replace(/\//g, '-') + '.pdf'

    res.setHeader('Content-disposition', `inline filename='${fileName}'`)
    res.setHeader('Content-type', 'application/pdf')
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
          token)
      let data = ''

      data = await service.fetchTemperature(reqmodel.id, reqmodel.startTs,
          reqmodel.endTs, reqmodel.sensor, reqmodel.token)
      await service.postReport(reqmodel.id, reqmodel.startTs, reqmodel.endTs,
          reqmodel.sensor, reqmodel.token)
      await pdfUtils.create(data, reqmodel, res)
    } catch (error) {
      res.status(error.status).json({error: error.message})
    }
  }
}
module.exports = new ReportController()


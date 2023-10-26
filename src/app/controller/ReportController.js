const utils = require('../../utils')
const pdfUtils = require('../pdf_create')
const service = require('../service/ReportService')
const reqModel = require('../models/ReportRequest')

class ReportController {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `inline filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')
    try {
      const authHeader = req.headers.authorization
      const [, token] = authHeader.split(' ')

      const reqmodel = new reqModel(req.body.id,
          utils.addToTimestamp(req.body.startTs, '06:00:00'),
          utils.addToTimestamp(req.body.endTs, '23:59:59'),
          req.body.sensor,
          req.body.customer,
          req.body.field,
          req.body.crmv,
          req.body.supervisor,
          token)

      let temperature = ''

      temperature = await service.fetchTemperature(reqmodel.id, reqmodel.startTs,
          reqmodel.endTs, reqmodel.sensor, reqmodel.token)
      await service.postReport(reqmodel.id, reqmodel.startTs, reqmodel.endTs,
          reqmodel.sensor, reqmodel.token)
      await pdfUtils.create(temperature, reqmodel, res)
    } catch (error) {
      res.status(error.status).json(error.message)
    }
  }
}
module.exports = new ReportController()


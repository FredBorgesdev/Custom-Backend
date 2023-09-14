const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')
class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `inline; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    const id = req.body.id
    const startTs = utils.addToTimestamp(req.body.startTs)
    const endTs = utils.addToTimestamp(req.body.endTs)
    const sensor = req.body.sensor

    let temperature = ''
    try {
      temperature = await service.fetchTemperature(id, startTs, endTs, sensor)
    } catch (error) {
      console.error('Error fetching data:', error)
    }

    try {
      await pdfUtils.create(temperature, res);

      res.status(200)
    } catch (error) {
      console.error('Error creating PDF:', error);
      res.status(500).json({ error: 'An error occurred while generating the PDF.' });
    }
  }
}
module.exports = new Controller()


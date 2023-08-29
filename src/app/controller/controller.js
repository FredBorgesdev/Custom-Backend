const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const fetch = require('../service/Service')
//import { fetchTemperature } from '../service/Service.js'


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `attachment; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    fetch.fetchTemperature('69817ad0-3df1-11ee-8ebe-f1fe97738998', '1688216268000', '1693307706000')

    try {
      const pdfBase64 = await pdfUtils.create(req.body);

      res.status(200)
        .send(Buffer.from(pdfBase64, 'base64'));
    } catch (error) {
      console.error('Error creating PDF:', error);
      res.status(500).json({ error: 'An error occurred while generating the PDF.' });
    }
  }
}
module.exports = new Controller()


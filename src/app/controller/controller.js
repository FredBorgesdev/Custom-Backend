const { nextLine } = require("pdf-lib")
const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `inline; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    let temperature = ''
    try {
      temperature = await service.fetchTemperature('c4d386c0-7abc-11ec-9260-a372f9bab905', '1690880400000', '1693558800000')
    } catch (error) {
      console.error('Error fetching login data:', error)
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


const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `attachment; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjYXJsb3MuaXZpc0Bpb3Rldy5jb20uYnIiLCJ1c2VySWQiOiJjMDkxNzQzMC0zMDU3LTExZWUtOGViZS1mMWZlOTc3Mzg5OTgiLCJzY29wZXMiOlsiVEVOQU5UX0FETUlOIl0sInNlc3Npb25JZCI6IjcwMTllZWVhLWE0ZDctNDFlMy04NGIwLTIwMjgyYTM2OWY0MSIsImlzcyI6InRoaW5nc2JvYXJkLmlvIiwiaWF0IjoxNjkzNDg3OTc2LCJleHAiOjE2OTM0OTY5NzYsImZpcnN0TmFtZSI6IkNhcmxvcyIsImxhc3ROYW1lIjoiSXZpcyIsImVuYWJsZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiJiZmM3NmM0MC03M2U3LTExZWMtYTA0Ny02NTkzNjg5YjA0OTQiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.xALghKRIrX0Gq8l7V9pPpA6uoNSxI3zWw9QyFZgb13B2l4DhS6lD4Boh4OhbJ8evbH8jpdY5QZFnEyj4jnjyew'

    try {
      service.fetchTemperature('c4d386c0-7abc-11ec-9260-a372f9bab905', '1690723748000', '1693488724781',token)

      // bysat device 69817ad0-3df1-11ee-8ebe-f1fe97738998
      //service.loginTB('user','pwd')

    } catch (error) {
      console.error('Error fetching login data:', error)
    }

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


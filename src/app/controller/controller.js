const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `inline; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjYXJsb3MuaXZpc0Bpb3Rldy5jb20uYnIiLCJ1c2VySWQiOiJjMDkxNzQzMC0zMDU3LTExZWUtOGViZS1mMWZlOTc3Mzg5OTgiLCJzY29wZXMiOlsiVEVOQU5UX0FETUlOIl0sInNlc3Npb25JZCI6IjlmOWIwMjkxLTYxNDgtNDk0Zi1iNWY1LTQ4MmM5ZjAxYTFkOSIsImlzcyI6InRoaW5nc2JvYXJkLmlvIiwiaWF0IjoxNjkzOTI4MDMwLCJleHAiOjE2OTM5MzcwMzAsImZpcnN0TmFtZSI6IkNhcmxvcyIsImxhc3ROYW1lIjoiSXZpcyIsImVuYWJsZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiJiZmM3NmM0MC03M2U3LTExZWMtYTA0Ny02NTkzNjg5YjA0OTQiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.RBVS1Kc7bA4qL9Sy0JbgJRngM2l4hSnVElvYp8oqPxek2EKEEyJDomS2gEMvSg7zPWnHuKX6BBdVd8WYFx4rRQ'
    let temperature = ''
    try {
      temperature = await service.fetchTemperature('c4d386c0-7abc-11ec-9260-a372f9bab905', '1690723748000', '1693488724781',token)

      // bysat device 69817ad0-3df1-11ee-8ebe-f1fe97738998
      //service.loginTB('user','pwd')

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


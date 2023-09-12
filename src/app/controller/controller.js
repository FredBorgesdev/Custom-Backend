const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `inline; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjYXJsb3MuaXZpc0Bpb3Rldy5jb20uYnIiLCJ1c2VySWQiOiJjMDkxNzQzMC0zMDU3LTExZWUtOGViZS1mMWZlOTc3Mzg5OTgiLCJzY29wZXMiOlsiVEVOQU5UX0FETUlOIl0sInNlc3Npb25JZCI6ImZkM2UxZDIwLTEyNDYtNDBiMS1iZDJjLWI4MGY4MTFkMTA1ZSIsImlzcyI6InRoaW5nc2JvYXJkLmlvIiwiaWF0IjoxNjk0NDg3OTc3LCJleHAiOjE2OTQ0OTY5NzcsImZpcnN0TmFtZSI6IkNhcmxvcyIsImxhc3ROYW1lIjoiSXZpcyIsImVuYWJsZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiJiZmM3NmM0MC03M2U3LTExZWMtYTA0Ny02NTkzNjg5YjA0OTQiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.xGM3E0tr01jvlUYoQc1hi4zB2YDurT9aq44mrCkcYX4IwkJtdeboZ_FUw076fstMSfGyCW40bx8cfeADk52bug'
    let temperature = ''
    try {
      temperature = await service.fetchTemperature('c4d386c0-7abc-11ec-9260-a372f9bab905', '1690880400000', '1693558800000', token)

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


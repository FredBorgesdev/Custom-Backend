const utils = require("../../utils")
const pdfUtils = require("../pdf_create")
const service = require('../service/Service')


class Controller {
  async report(req, res) {
    const fileName = 'report' + utils.currenteTime() + '.pdf'

    res.setHeader('Content-disposition', `attachment; filename="${fileName}"`)
    res.setHeader('Content-type', 'application/pdf')

    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJjYXJsb3MuaXZpc0Bpb3Rldy5jb20uYnIiLCJ1c2VySWQiOiJjMDkxNzQzMC0zMDU3LTExZWUtOGViZS1mMWZlOTc3Mzg5OTgiLCJzY29wZXMiOlsiVEVOQU5UX0FETUlOIl0sInNlc3Npb25JZCI6ImZlYzllOTAxLTNjMjMtNDgzMi04ZmZkLWM2YzJjNzc4MjYwNCIsImlzcyI6InRoaW5nc2JvYXJkLmlvIiwiaWF0IjoxNjkzNDAyMDU0LCJleHAiOjE2OTM0MTEwNTQsImZpcnN0TmFtZSI6IkNhcmxvcyIsImxhc3ROYW1lIjoiSXZpcyIsImVuYWJsZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiJiZmM3NmM0MC03M2U3LTExZWMtYTA0Ny02NTkzNjg5YjA0OTQiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.jbfitv4Yw7T7kc4uXM3Dcay4sXuwmtzFuxwxXdpnOb43XbB6tyl3ExPoc1qGudaSXXUAVfZeRZA5AIhXEBH9hA'

    try {
      service.fetchTemperature('69817ad0-3df1-11ee-8ebe-f1fe97738998', '1674942506000', '1693408866000',token)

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


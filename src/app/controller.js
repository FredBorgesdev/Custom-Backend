const utils = require("../utils")
const pdfUtils = require("./pdf_create")

class Controller {
     async report(req,res){    
        const fileName = 'report' + utils.timeStamp()+'.pdf'

        res.setHeader('Content-disposition', `attachment; filename="${fileName}"`)
        res.setHeader('Content-type', 'application/pdf')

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
module.exports =  new Controller()


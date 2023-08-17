const utils = require("../utils")
const pdf = require('pdfkit');


class Controller {
     async report(req,res){    
        const fileName = 'report' + utils.timeStamp()+'.pdf'

        res.setHeader('Content-disposition', `attachment; filename="${fileName}"`)
        res.setHeader('Content-type', 'application/pdf')

        const doc =  new pdf();
     
        const pdfBase64 = await utils.createPdf(doc, req, res)

         return res.status(200).end({ pdfBase64: pdfBase64 }) 
    }
}
module.exports =  new Controller()


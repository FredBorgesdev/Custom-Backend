const pdf = require('pdfkit')
const { temperatureDate } = require('../utils')
const { emptyMessages } = require("../res/strings")
const { sizes } = require("../res/values")

async function create(data, res) {
    const doc = new pdf({ size: 'A4' })

    doc.pipe(res)

    const finalData = temperatureDate(data)
    const keys = Object.keys(finalData)
    let period = ""
    if (!keys === 0) {
        console.log("aqui")

        let firstDate = keys[0].slice(0, 10)
        let lastDate = keys[keys.length - 1].slice(0, 10)
        period = (firstDate + " a " + lastDate)
        createTable(finalData, doc)
    }
    createHeader(doc, period)
    
    doc.moveDown()
    doc.font('Times-Roman')
    doc.fontSize(sizes.font.f)
    doc.text(emptyMessages.emptyDataInModel, 20)
    doc.end();

    res.status(200)
    return doc
}

function createTable(data, doc) {
    tableHeader(doc)
    const startX = sizes.margin.X
    const dayXDiv = 50
    const sizeXdiv = 130

    const morningXStart = startX + dayXDiv
    const lateXStart = morningXStart + sizeXdiv
    const nightXStart = lateXStart + sizeXdiv


    //line preset borders
        Object.keys(data).forEach((item, index) => {

            let startY = 150 + sizes.cell.height * (index + 1)
            //if (index>=22) startY = 20 + sizes.cell.height * (index-21)
            const day = data[item]

            doc.rect(startX, startY, sizes.cell.width, sizes.cell.height).stroke()
            doc.rect(morningXStart, startY, sizeXdiv, sizes.cell.height).stroke()
            doc.rect(lateXStart, startY, sizeXdiv, sizes.cell.height).stroke()
            doc.rect(nightXStart, startY, sizeXdiv, sizes.cell.height).stroke()
            doc.rect(morningXStart, startY, sizeXdiv / 2, sizes.cell.height).stroke()
            doc.rect(lateXStart, startY, sizeXdiv / 2, sizes.cell.height).stroke()
            doc.rect(nightXStart, startY, sizeXdiv / 2, sizes.cell.height).stroke()

            doc.text(item.slice(0, sizes.margin.base), startX + sizes.margin.base, startY + sizes.margin.base)
            doc.text(day[0].ts.slice(11, 20), morningXStart + sizes.margin.base, startY + sizes.margin.base)
            doc.text(day[0].value, morningXStart + sizeXdiv / 2 + sizes.margin.base, startY + sizes.margin.base)
            doc.text(day[1].ts.slice(11, 20), lateXStart + sizes.margin.base, startY + sizes.margin.base)
            doc.text(day[1].value, lateXStart + sizeXdiv / 2 + sizes.margin.base, startY + sizes.margin.base)
            if (Object.keys(day)[2]) {
                doc.text(day[2].ts.slice(11, 20), nightXStart + sizes.margin.base, startY + sizes.margin.base)
                doc.text(day[2].value, nightXStart + sizeXdiv / 2 + sizes.margin.base, startY + sizes.margin.base)
            }
        })
}


function tableHeader(doc) {
    doc.font('Times-Bold')
    doc.fontSize(sizes.font.font12)

    const startX = sizes.margin.X
    const dayXDiv = 50

    const morningXStart = startX + dayXDiv
    const sizeXdiv = 130

    const lateXStart = morningXStart + sizeXdiv

    const nightXStart = lateXStart + sizeXdiv

    const startY = 130

    const sizeYDiv = startY + sizes.cell.height


    doc.rect(startX, startY, sizes.cell.width, sizes.cell.height * 2).stroke()

    doc.text('Dia', startX + sizes.margin.base, startY + sizes.margin.base)
    doc.rect(startX, startY, dayXDiv, sizes.cell.height * 2).stroke()

    doc.rect(morningXStart, startY, sizeXdiv, sizes.cell.height).fillAndStroke('green', 'black').stroke()
    doc.fill('black')
    doc.text('Manhã', morningXStart + 55, startY + sizes.margin.base)

    doc.rect(morningXStart, startY, sizeXdiv, sizes.cell.height * 2).stroke()
    doc.text('Hora', morningXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(morningXStart, sizeYDiv, sizeXdiv / 2, sizes.cell.height).stroke()
    doc.text('C°', morningXStart + sizeXdiv / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)

    doc.rect(lateXStart, startY, sizeXdiv, sizes.cell.height).fillAndStroke('yellow', 'black').stroke()
    doc.fill('black')
    doc.text('Tarde', lateXStart + 55, startY + sizes.margin.base)

    doc.rect(lateXStart, startY, sizeXdiv, sizes.cell.height * 2).stroke()
    doc.text('Hora', lateXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(lateXStart, sizeYDiv, sizeXdiv / 2, sizes.cell.height).stroke()
    doc.text('C°', lateXStart + sizeXdiv / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)

    doc.rect(nightXStart, startY, sizeXdiv, sizes.cell.height).fillAndStroke('purple', 'black').stroke()
    doc.fill('black')
    doc.text('Noite', nightXStart + 55, startY + sizes.margin.base)

    doc.rect(nightXStart, startY, sizeXdiv, sizes.cell.height * 2).stroke()
    doc.text('Hora', nightXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(nightXStart, sizeYDiv, sizeXdiv / 2, sizes.cell.height).stroke()
    doc.text('C°', nightXStart + sizeXdiv / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)

    doc.text('Observações', nightXStart + sizeXdiv + sizes.margin.base, startY + sizes.margin.base)
}
function createHeader(doc, period) {

    doc.font('Times-Bold')
    doc.fontSize(9)

    // Configurar as posições das bordas
    const startX = sizes.margin.X
    const divX = 400
    const divX2 = 200
    const startY = 20;

    // Desenhar as bordas da tabela
    doc.rect(startX, startY, sizes.cell.width, sizes.cell.height30).stroke()
    doc.rect(startX + divX, startY, sizes.cell.width - divX, sizes.cell.height30).stroke()
    doc.rect(startX, startY, sizes.cell.width, sizes.cell.height30 * 2).stroke()
    doc.rect(startX, startY, sizes.cell.width, sizes.cell.height30 * 3).stroke()
    doc.rect(startX + divX2, startY * 4, sizes.cell.width - divX2, sizes.cell.height30).stroke()

    // Cabeçalho da tabela
    doc.text('Nome do Estabelecimento', startX + sizes.margin.base, startY + sizes.margin.base)

    doc.text('CRMV', startX + divX + sizes.margin.base, startY + sizes.margin.base)

    doc.text('Responsável Técnico', startX + sizes.margin.base, startY * 3 - sizes.margin.base)

    doc.text('Período do Relatório', startX + sizes.margin.base, startY * 4 + sizes.margin.base)
    doc.text(period, startX + sizes.margin.base, startY * 4 + 20)

    doc.text('Equipamento/Setor', startX + divX2 + sizes.margin.base, startY * 4 + sizes.margin.base)
}
module.exports = {
    create
}

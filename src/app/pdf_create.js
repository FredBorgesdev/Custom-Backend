const pdf = require('pdfkit')
const utils = require('../utils')

async function create(data, res) {
    const doc = new pdf()

    doc.pipe(res)

    const finalData = utils.temperatureDate(data)
    const keys = Object.keys(finalData);

    const firstDate = keys[0].slice(0,10)
    const lastDate = keys[keys.length-1].slice(0,10)
    const period = (firstDate + " a "+ lastDate)
    createHeader(doc, period)
    createTable(finalData, doc)

    doc.end();

    return doc
}

function createTable(data, doc) {
    tableHeader(doc)
    const startX = 20
    const cellWidth = 575
    const dayXDiv = 50
    const sizeXdiv = 130

    const morningXStart = startX + dayXDiv
    const lateXStart = morningXStart + sizeXdiv
    const nightXStart = lateXStart + sizeXdiv

    const cellHeight = 20

    //line preset borders

    Object.keys(data).forEach((item, index) => {

        const day = data[item]
        const startY = 150 + cellHeight * (index + 1)

        doc.rect(startX, startY, cellWidth, cellHeight).stroke()
        doc.rect(morningXStart, startY, sizeXdiv, cellHeight).stroke()
        doc.rect(lateXStart, startY, sizeXdiv, cellHeight).stroke()
        doc.rect(nightXStart, startY, sizeXdiv, cellHeight).stroke()
        doc.rect(morningXStart, startY, sizeXdiv / 2, cellHeight).stroke()
        doc.rect(lateXStart, startY, sizeXdiv / 2, cellHeight).stroke()
        doc.rect(nightXStart, startY, sizeXdiv / 2, cellHeight).stroke()

        doc.text(item.slice(0, 5), startX + 5, startY + 5)
        doc.text(day[0].ts.slice(11, 20), morningXStart + 5, startY + 5)
        doc.text(day[0].value + "C°", morningXStart + sizeXdiv / 2 + 5, startY + 5)
        doc.text(day[1].ts.slice(11, 20), lateXStart + 5, startY + 5)
        doc.text(day[1].value + "C°", lateXStart + sizeXdiv / 2 + 5, startY + 5)
        if (Object.keys(day)[2]) {
            doc.text(day[2].ts.slice(11, 20), nightXStart + 5, startY + 5)
            doc.text(day[2].value + "C°", nightXStart + sizeXdiv / 2 + 5, startY + 5)
        }

    })

}


function tableHeader(doc) {
    doc.font('Times-Bold')
    doc.fontSize(12)

    const startX = 20
    const dayXDiv = 50

    const morningXStart = startX + dayXDiv
    const sizeXdiv = 130

    const lateXStart = morningXStart + sizeXdiv

    const nightXStart = lateXStart + sizeXdiv

    const startY = 130
    const cellHeight = 20

    const sizeYDiv = startY + cellHeight

    const cellWidth = 575

    doc.rect(startX, startY, cellWidth, cellHeight * 2).stroke()

    doc.text('Dia', startX + 5, startY + 5)
    doc.rect(startX, startY, dayXDiv, cellHeight * 2).stroke()

    doc.rect(morningXStart, startY, sizeXdiv, cellHeight).fillAndStroke('green', 'black').stroke()
    doc.fill('black')
    doc.text('Manhã', morningXStart + 60, startY + 5)

    doc.rect(morningXStart, startY, sizeXdiv, cellHeight * 2).stroke()
    doc.text('Hora', morningXStart + 5, sizeYDiv + 5)
    doc.rect(morningXStart, sizeYDiv, sizeXdiv / 2, cellHeight).stroke()
    doc.text('C°', morningXStart + sizeXdiv / 2 + 5, sizeYDiv + 5)

    doc.rect(lateXStart, startY, sizeXdiv, cellHeight).fillAndStroke('yellow', 'black').stroke()
    doc.fill('black')
    doc.text('Tarde', lateXStart + 60, startY + 5)

    doc.rect(lateXStart, startY, sizeXdiv, cellHeight * 2).stroke()
    doc.text('Hora', lateXStart + 5, sizeYDiv + 5)
    doc.rect(lateXStart, sizeYDiv, sizeXdiv / 2, cellHeight).stroke()
    doc.text('C°', lateXStart + sizeXdiv / 2 + 5, sizeYDiv + 5)

    doc.rect(nightXStart, startY, sizeXdiv, cellHeight).fillAndStroke('purple', 'black').stroke()
    doc.fill('black')
    doc.text('Noite', nightXStart + 60, startY + 5)

    doc.rect(nightXStart, startY, sizeXdiv, cellHeight * 2).stroke()
    doc.text('Hora', nightXStart + 5, sizeYDiv + 5)
    doc.rect(nightXStart, sizeYDiv, sizeXdiv / 2, cellHeight).stroke()
    doc.text('C°', nightXStart + sizeXdiv / 2 + 5, sizeYDiv + 5)

    doc.text('Observações', nightXStart + sizeXdiv + 5, startY + 5)
}
function createHeader(doc, period) {

    doc.font('Times-Bold')
    doc.fontSize(9)

    // Configurar as posições das bordas
    const startX = 20
    const divX = 400
    const divX2 = 200
    const startY = 20;
    const cellWidth = 575
    const cellHeight = 30

    // Desenhar as bordas da tabela
    doc.rect(startX, startY, cellWidth, cellHeight).stroke()
    doc.rect(startX + divX, startY, cellWidth - divX, cellHeight).stroke()
    doc.rect(startX, startY, cellWidth, cellHeight * 2).stroke()
    doc.rect(startX, startY, cellWidth, cellHeight * 3).stroke()
    doc.rect(startX + divX2, startY * 4, cellWidth - divX2, cellHeight).stroke()

    // Cabeçalho da tabela
    doc.text('Nome do Estabelecimento', startX + 5, startY + 5)

    doc.text('CRMV', startX + divX + 5, startY + 5)

    doc.text('Responsável Técnico', startX + 5, startY * 3 - 5)

    doc.text('Período do Relatório', startX + 5, startY * 4 + 5)
    doc.text(period, startX + 5, startY * 4 + 20)

    doc.text('Equipamento/Setor', startX + divX2 + 5, startY * 4 + 5)
}
module.exports = {
    create
}

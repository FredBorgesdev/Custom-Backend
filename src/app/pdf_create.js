const pdf = require('pdfkit')
const utils = require('../utils')

async function create(data, res) {
    const doc = new pdf()

    doc.pipe(res)
    createHeader(doc)
    createTable(data, doc)

    doc.end();

    return doc
}

function createTable(data, doc) {
    tableHeader(doc)
    const startX = 20
    const cellWidth = 575
    const dayXDiv = 50
    const sizeXdiv = 170

    const morningXStart = startX + dayXDiv
    const lateXStart = morningXStart + sizeXdiv


    const cellHeight = 20


    //line preset borders
    const teste = utils.temperatureDate(data)
    console.log(teste)

    data.forEach(function (item, index) {
        //console.log(item.ts + " valor " + item.value)
        const startY = 150 + cellHeight * (index + 1)

        doc.rect(startX, startY, cellWidth, cellHeight).stroke()
        doc.rect(morningXStart, startY, sizeXdiv, cellHeight).stroke()
        doc.rect(lateXStart, startY, sizeXdiv, cellHeight).stroke()
        doc.rect(morningXStart, startY, sizeXdiv / 2, cellHeight).stroke()
        doc.rect(lateXStart, startY, sizeXdiv / 2, cellHeight).stroke()

    })

}


function tableHeader(doc) {
    doc.font('Times-Bold')
    doc.fontSize(12)

    const startX = 20
    const dayXDiv = 50

    const morningXStart = startX + dayXDiv
    const sizeXdiv = 170

    const lateXStart = morningXStart + sizeXdiv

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
    doc.text('MIN', morningXStart + 5, sizeYDiv + 5)
    doc.rect(morningXStart, sizeYDiv, sizeXdiv / 2, cellHeight).stroke()
    doc.text('MAX', morningXStart + sizeXdiv / 2 + 5, sizeYDiv + 5)

    doc.rect(lateXStart, startY, sizeXdiv, cellHeight).fillAndStroke('yellow', 'black').stroke()
    doc.fill('black')
    doc.text('Tarde', lateXStart + 60, startY + 5)

    doc.rect(lateXStart, startY, sizeXdiv, cellHeight * 2).stroke()
    doc.text('MIN', lateXStart + 5, sizeYDiv + 5)
    doc.rect(lateXStart, sizeYDiv, sizeXdiv / 2, cellHeight).stroke()
    doc.text('MAX', lateXStart + sizeXdiv / 2 + 5, sizeYDiv + 5)

    doc.text('Observações', lateXStart + sizeXdiv + 60, startY + 5)
}
function createHeader(doc) {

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

    doc.text('Equipamento/Setor', startX + divX2 + 5, startY * 4 + 5)
}
module.exports = {
    create
}

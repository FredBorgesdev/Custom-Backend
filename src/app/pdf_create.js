const pdf = require('pdfkit')
const { temperatureDate } = require('../utils')
const { emptyMessages } = require("../res/strings")
const { sizes } = require("../res/values")

async function create(data, res) {
    const doc = new pdf({ size: 'A4' })

    doc.pipe(res)

    const finalData = temperatureDate(data)
    const keys = Object.keys(finalData)
    let firstDate = keys[0].slice(0, 10)
    let lastDate = keys[keys.length - 1].slice(0, 10)
    const period = (firstDate + " a " + lastDate)
    
    createHeader(doc, period)
    createTable(finalData, doc)

    doc.end();

    res.status(200)
    return doc
}

function createTable(data, doc) {
    tableHeader(doc)
    const startX = sizes.margin.X
    doc.fontSize(sizes.font.font10)

    const morningXStart = startX + sizes.divX.day
    const lateXStart = morningXStart + sizes.divX.cellSize
    const nightXStart = lateXStart + sizes.divX.cellSize


    //line preset borders
    Object.keys(data).forEach((item, index) => {

        let startY = 150 + sizes.cell.height * (index + 1)
        //if (index>=22) startY = 20 + sizes.cell.height * (index-21)
        const day = data[item]

        doc.rect(startX, startY, sizes.cell.width, sizes.cell.height).stroke()
        doc.rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke()
        doc.rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke()
        doc.rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke()
        doc.rect(morningXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
        doc.rect(lateXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
        doc.rect(nightXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
        doc.rect(nightXStart+ sizes.divX.cellSize, startY, sizes.divX.cellSize, sizes.cell.height).stroke()


        doc.text(item.slice(0, sizes.margin.base), startX + sizes.margin.base, startY + sizes.margin.base)
        doc.text(day[0].ts.slice(11, 20), morningXStart + sizes.margin.base, startY + sizes.margin.base)
        doc.text(day[0].value, morningXStart + sizes.divX.cellSize / 2 + sizes.margin.base, startY + sizes.margin.base)
        doc.text(day[1].ts.slice(11, 20), lateXStart + sizes.margin.base, startY + sizes.margin.base)
        doc.text(day[1].value, lateXStart + sizes.divX.cellSize / 2 + sizes.margin.base, startY + sizes.margin.base)
        if (Object.keys(day)[2]) {
            doc.text(day[2].ts.slice(11, 20), nightXStart + sizes.margin.base, startY + sizes.margin.base)
            doc.text(day[2].value, nightXStart + sizes.divX.cellSize / 2 + sizes.margin.base, startY + sizes.margin.base)
        }
    })
    doc.moveDown()
    doc.font('Times-Roman')
    doc.fontSize(sizes.font.font12)
    doc.text(emptyMessages.emptyDataInModel, 20)
}


function tableHeader(doc) {
    doc.font('Times-Bold')
    doc.fontSize(sizes.font.font12)

    const startX = sizes.margin.X

    const morningXStart = startX + sizes.divX.day

    const lateXStart = morningXStart + sizes.divX.cellSize

    const nightXStart = lateXStart + sizes.divX.cellSize

    const startY = 130

    const sizeYDiv = startY + sizes.cell.height


    doc.rect(startX, startY, sizes.cell.width, sizes.cell.height * 2).stroke()

    doc.text('Dia', startX + sizes.margin.base, startY + sizes.margin.base)
    doc.rect(startX, startY, sizes.divX.day, sizes.cell.height * 2).stroke()

    doc.rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height).fillAndStroke('green', 'black').stroke()
    doc.fill('black')
    doc.text('Manhã', morningXStart + 50, startY + sizes.margin.base)

    doc.rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height * 2).stroke()
    doc.text('Hora', morningXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(morningXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
    doc.text('C°', morningXStart + sizes.divX.cellSize / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)

    doc.rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height).fillAndStroke('yellow', 'black').stroke()
    doc.fill('black')
    doc.text('Tarde', lateXStart + 50, startY + sizes.margin.base)

    doc.rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height * 2).stroke()
    doc.text('Hora', lateXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(lateXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
    doc.text('C°', lateXStart + sizes.divX.cellSize / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)

    doc.rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height).fillAndStroke('purple', 'black').stroke()
    doc.fill('black')
    doc.text('Noite', nightXStart + 50, startY + sizes.margin.base)

    doc.rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height * 2).stroke()
    doc.text('Hora', nightXStart + sizes.margin.base, sizeYDiv + sizes.margin.base)
    doc.rect(nightXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke()
    doc.text('C°', nightXStart + sizes.divX.cellSize / 2 + sizes.margin.base, sizeYDiv + sizes.margin.base)


    doc.rect(nightXStart+ sizes.divX.cellSize, startY, sizes.divX.cellSize, sizes.cell.height*2).stroke()

    doc.text('Rubrica', nightXStart + sizes.divX.cellSize + sizes.margin.base, startY + sizes.margin.base,{lineBreak: false})

    doc.text('Observações', nightXStart + sizes.divX.cellSize*2 + sizes.margin.base, startY + sizes.margin.base,{lineBreak: false})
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

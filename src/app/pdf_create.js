const pdf = require('pdfkit')

async function create(data, res) {
    const doc = new pdf()

    doc.pipe(res)
    createHeader(doc)
    createTable(data,doc)

    doc.end();

    return doc
}

function createTable(data,doc){
    doc.font('Times-Roman')
    doc.fontSize(12)

    const startX = 20
    const startY = 130
    const cellWidth = 575
    const cellHeight = 20


    doc.rect(startX, startY, cellWidth, cellHeight * 2).stroke()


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

    doc.text('Responsável Técnico', startX + 5, startY * 3 - 5 )

    doc.text('Período do Relatório', startX + 5, startY * 4+5 )

    doc.text('Equipamento/Setor', startX + divX2 + 5, startY * 4+5)
}
module.exports = {
    create
}

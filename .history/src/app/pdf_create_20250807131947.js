const Pdf = require('pdfkit')
const fs = require('fs').promises
const path = require('path')
const {
  temperatureDate,
  timeStampConverter,
  currentTime
} = require('./utils/report')
const { emptyMessages } = require('../res/strings')

async function createPdf(data, fileName = 'output.pdf') {
  const doc = new Pdf({ margin: 50 })
  const filePath = path.join(__dirname, fileName)
  const writeStream = await fs.open(filePath, 'w')
  doc.pipe(writeStream.createWriteStream())

  // Cabeçalho
  doc
    .fontSize(18)
    .text('Relatório de Temperatura', { align: 'center' })
    .moveDown()

  // Informações do tempo
  const now = currentTime()
  doc
    .fontSize(12)
    .text(`Gerado em: ${now}`, { align: 'right' })
    .moveDown(1.5)

  // Verifica se há dados
  if (!data || data.length === 0) {
    doc
      .fontSize(14)
      .text(emptyMessages.noDataAvailable, { align: 'center' })
  } else {
    const columnPositions = {
      date: 50,
      temp1: 200,
      temp2: 350
    }

    const columnWidths = {
      date: 130,  // diminuída
      temp1: 150,
      temp2: 150
    }

    const headerHeight = 30
    const rowHeight = 28 // altura das linhas aumentada

    // Cabeçalho da tabela
    doc
      .fontSize(12)
      .text('Data', columnPositions.date, doc.y, {
        width: columnWidths.date,
        align: 'center'
      })
      .text('Sensor 1 (°C)', columnPositions.temp1, doc.y, {
        width: columnWidths.temp1,
        align: 'center'
      })
      .text('Sensor 2 (°C)', columnPositions.temp2, doc.y, {
        width: columnWidths.temp2,
        align: 'center'
      })
    doc.moveDown(0.5)

    // Linhas da tabela
    data.forEach((entry, index) => {
      const y = doc.y
      const date = temperatureDate(entry.ts)
      const temp1 = entry.values?.temp1?.toFixed(1) || '-'
      const temp2 = entry.values?.temp2?.toFixed(1) || '-'

      doc
        .fontSize(11)
        .text(date, columnPositions.date, y, {
          width: columnWidths.date,
          align: 'center'
        })
        .text(temp1, columnPositions.temp1, y, {
          width: columnWidths.temp1,
          align: 'center'
        })
        .text(temp2, columnPositions.temp2, y, {
          width: columnWidths.temp2,
          align: 'center'
        })

      doc.moveDown(0.5)
    })
  }

  // Finalizar PDF
  doc.end()
  await new Promise((resolve) => doc.on('finish', resolve))
  await writeStream.close()
  return filePath
}

module.exports = {
  createPdf
}

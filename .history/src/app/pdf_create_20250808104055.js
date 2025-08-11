const Pdf = require('pdfkit')
const fs = require('fs').promises
const path = require('path')
const {
  temperatureDate,
  timeStampConverter,
  timeStampConverterInverso,
  currentTime,
} = require('./utils/report')
const {emptyMessages} = require('../res/strings')
const {sizes} = require('../res/values')

async function create(data, infos, res = null) {
  const doc = new Pdf({ size: 'A4', bufferPages: true });
  const buffers = [];

  return new Promise(async (resolve, reject) => {
    doc.on('data', (buffer) => {
      buffers.push(buffer);
        if (res) { 
            res.write(buffer);
        }
    });

    doc.on('end', () => {
      const pdfBuffer = Buffer.concat(buffers);
      if (res) res.end();
      resolve(pdfBuffer);
    });

    try {
      const firstDate = timeStampConverterInverso(infos.startTs).slice(0, 10);
      const lastDate = timeStampConverterInverso(infos.endTs).slice(0, 10);

      const finalData = temperatureDate(
        data,
        timeStampConverter(infos.startTs).slice(0, 10),
        timeStampConverter(infos.endTs).slice(0, 10)
      );

      const period = `${firstDate} a ${lastDate}`;

      doc.font('Helvetica');

      if (Object.keys(finalData).length > 29) {
        doc.addPage();
        doc.switchToPage(0);
      }

      if (infos.imagem && infos.image.length > 100) {
        await createHeaderWithImage(doc, infos, period);
        doc.switchToPage(0);
      } else {
        createHeader(doc, infos, period);
      }

      createTable(finalData, doc);
      createPageFooter(doc);

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * FUNÇÃO MODIFICADA
 * Adicionada a cor de fundo nas colunas de dados.
 */
function createTable(data, doc) {
  tableHeader(doc)
  doc.fontSize(sizes.font.font10)
  let foundSM = false
  let todayEmpty = false

  const morningXStart = sizes.margin.X + sizes.divX.day
  const lateXStart = morningXStart + sizes.divX.cellSize
  const nightXStart = lateXStart + sizes.divX.cellSize
  let lineCount = 0
  let handler = 0
  let aux = false


  Object.keys(data).forEach((item, index) => {
    const startY =
      index > 29 ?
        145 + sizes.cell.height * (handler + 1) :
        150 + sizes.cell.height * (index + 1)

    if (index > 29) handler++

    endTableY = startY
    const day = data[item]
    lineCount++

    doc
        .rect(sizes.margin.X, startY, sizes.cell.width, sizes.cell.height)
        .stroke()
    
    // --- ALTERAÇÃO AQUI ---
    // Aplicando a cor de fundo e a borda para cada coluna de período
    doc
        .rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .fillAndStroke('#f7eee0', 'black') // Cor para Manhã
    doc
        .rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .fillAndStroke('#def6f8', 'black') // Cor para Tarde
    doc
        .rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .fillAndStroke('#f8dee9', 'black') // Cor para Noite
    // --- FIM DA ALTERAÇÃO ---

    doc
        .rect(morningXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height)
        .stroke()
    doc
        .rect(lateXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height)
        .stroke()
    doc
        .rect(nightXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height)
        .stroke()
    doc
        .rect(
            nightXStart + sizes.divX.cellSize,
            startY,
            80,
            sizes.cell.height,
        )
        .stroke()

    doc.fill('black'); // Garante que o texto seja desenhado em preto

    doc.text(
        item.slice(0, 5),
        sizes.margin.X + 2 + sizes.margin.base,
        startY + 2 + sizes.margin.base,
    )

    if (day.morning) {
      if (day.morning.ts === 'SM') {
        doc.text(
            day.morning.ts,
            morningXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      } else {
        doc.text(
            day.morning.ts.slice(11, 20),
            morningXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      }
      doc.text(
          day.morning.value,
          morningXStart + sizes.divX.cellSize / 1.7 + sizes.margin.base,
          startY + 2 + sizes.margin.base,
      )
    }

    if (day.afternoon) {
      if (day.afternoon.ts === 'SM') {
        doc.text(
            day.afternoon.ts,
            lateXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      } else {
        doc.text(
            day.afternoon.ts.slice(11, 20),
            lateXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      }
      doc.text(
          day.afternoon.value,
          lateXStart + sizes.divX.cellSize / 1.7 + sizes.margin.base,
          startY + 2 + sizes.margin.base,
      )
    }

    if (day.evening) {
      if (day.evening.ts === 'SM') {
        doc.text(
            day.evening.ts,
            nightXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      } else {
        doc.text(
            day.evening.ts.slice(11, 20),
            nightXStart + sizes.margin.base + 5,
            startY + 2 + sizes.margin.base,
        )
      }
      doc.text(
          day.evening.value,
          nightXStart + sizes.divX.cellSize / 1.7 + sizes.margin.base,
          startY + 2 + sizes.margin.base,
      )
    }
    if (day.morning && day.morning.ts.startsWith('SM')) {
      foundSM = true
    }

    if (day.afternoon && day.afternoon.ts.startsWith('SM')) {
      foundSM = true
    }

    if (day.evening && day.evening.ts.startsWith('SM')) {
      foundSM = true
    }
    if (
      index === Object.keys(data).length - 1 &&
      (day.morning.value.endsWith('**') ||
        day.afternoon.value.endsWith('**') ||
        day.evening.value.endsWith('**'))
    ) {
      todayEmpty = true
    }
    if (lineCount > 29 && aux === false) {
      aux = true
      doc.switchToPage(1)
    }
  })

  if (foundSM) {
    doc.moveDown()
    doc.text(
        emptyMessages.smStatusCaption,
        sizes.margin.X,
    )
  }
  if (foundSM || todayEmpty) {
    doc.moveDown()
    doc.fontSize(sizes.font.font11)
    doc.text(emptyMessages.emptyDataInModel, sizes.margin.X)
  }

  if (todayEmpty) {
    doc.moveDown()
    doc.text(emptyMessages.currentRequired, sizes.margin.X)
  }
}

function tableHeader(doc) {
  doc.fontSize(sizes.font.font12)

  const morningXStart = sizes.margin.X + sizes.divX.day
  const lateXStart = morningXStart + sizes.divX.cellSize
  const nightXStart = lateXStart + sizes.divX.cellSize
  const sizeYDiv = sizes.divY.cellSize + sizes.cell.height

  doc
      .rect(
          sizes.margin.X,
          sizes.divY.cellSize,
          sizes.cell.width,
          sizes.cell.height * 2,
      )
      .stroke()

  doc.text(
      'Dia',
      sizes.margin.X + 6 + sizes.margin.base,
      sizes.divY.cellSize + 12 + sizes.margin.base,
  )
  doc
      .rect(
          sizes.margin.X,
          sizes.divY.cellSize,
          sizes.divX.day,
          sizes.cell.height * 2,
      )
      .stroke()

  // --- Bloco MANHÃ ---
  doc // Título principal
      .rect(
          morningXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('#f7eee0', 'black')
  doc.fill('black')
  doc.text(
      'Manhã',
      morningXStart * 1.20 + sizes.margin.word,
      sizes.divY.cellSize + 2 + sizes.margin.base, 
  )
  doc // Borda externa do bloco
      .rect(
          morningXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // Desenha o fundo para a linha das subcolunas
  doc
    .rect(morningXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height)
    .fillAndStroke('#f7eee0', 'black')
  
  doc.fill('black') // Garante que o texto seja preto
  doc.text(
      'Horário',
      morningXStart + 8.5 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )
  doc // Linha vertical que separa Horário e Temp
      .rect(morningXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp. (ºC)',
      morningXStart + sizes.divX.cellSize * 0.51 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )

  // --- Bloco TARDE ---
  doc // Título principal
      .rect(
          lateXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('#def6f8', 'black')
  doc.fill('black')
  doc.text(
      'Tarde',
      lateXStart * 1.10 + sizes.margin.word,
      sizes.divY.cellSize + 2 + sizes.margin.base,
  )
  doc // Borda externa do bloco
      .rect(
          lateXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // Desenha o fundo para a linha das subcolunas
  doc
    .rect(lateXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height)
    .fillAndStroke('#def6f8', 'black')

  doc.fill('black') // Garante que o texto seja preto
  doc.text(
      'Horário',
      lateXStart + 8.5 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )
  doc // Linha vertical que separa Horário e Temp
      .rect(lateXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp. (ºC)',
      lateXStart + sizes.divX.cellSize * 0.51 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )

  // --- Bloco NOITE ---
  doc // Título principal
      .rect(
          nightXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('#f8dee9', 'black')
  doc.fill('black')
  doc.text(
      'Noite',
      nightXStart * 1.05 + sizes.margin.word,
      sizes.divY.cellSize + 2 + sizes.margin.base,
  )
  doc // Borda externa do bloco
      .rect(
          nightXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // Desenha o fundo para a linha das subcolunas
  doc
    .rect(nightXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height)
    .fillAndStroke('#f8dee9', 'black')
  
  doc.fill('black') // Garante que o texto seja preto
  doc.text(
      'Horário',
      nightXStart + 8.5 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )
  doc // Linha vertical que separa Horário e Temp
      .rect(nightXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp. (ºC)',
      nightXStart + sizes.divX.cellSize * 0.51 + sizes.margin.base,
      sizeYDiv + 2 + sizes.margin.base,
  )

  doc
      .rect(
          nightXStart + sizes.divX.cellSize,
          sizes.divY.cellSize,
          80,
          sizes.cell.height * 2,
      )
      .stroke()

  doc.text(
      'Rubrica',
      nightXStart + sizes.divX.cellSize + 15 + sizes.margin.base,
      sizes.divY.cellSize + 12 + sizes.margin.base,
      {lineBreak: false},
  )

  doc.text(
      'Observações',
      nightXStart + sizes.divX.cellSize * 2 - 38 + sizes.margin.base,
      sizes.divY.cellSize + 12 + sizes.margin.base,
      {lineBreak: false},
  )
}

function createHeader(doc, infos, period) {
  doc.font('Helvetica')
  doc.fontSize(sizes.font.font9)

  doc
      .rect(sizes.margin.X, sizes.margin.Y,
          sizes.cell.width, sizes.cell.height30)
      .stroke()
  doc
      .rect(
          sizes.margin.X + sizes.divX.px400,
          (sizes.margin.Y + sizes.margin.base) * 2,
          sizes.cell.width - sizes.divX.px400,
          sizes.cell.height30,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X,
          sizes.margin.Y,
          sizes.cell.width,
          sizes.cell.height30 * 2,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X,
          sizes.margin.Y,
          sizes.cell.width,
          sizes.cell.height30 * 3,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X + sizes.divX.px200,
          sizes.margin.Y * 4,
          sizes.cell.width - sizes.divX.px200,
          sizes.cell.height30,
      )
      .stroke()

  doc.text(
      'Nome do Estabelecimento',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y + sizes.margin.base,
  )

  doc.text(
      'CRMV',
      sizes.margin.X + sizes.divX.px400 + sizes.margin.base,
      sizes.margin.Y * 3 - sizes.margin.base,
  )

  doc.text(
      'Responsável Técnico',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 3 - sizes.margin.base,
  )

  doc.text(
      'Período do Relatório',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.base,
  )

  doc.text(
      'Equipamento/Setor',
      sizes.margin.X + sizes.divX.px200 + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.base,
  )

  doc.fontSize(sizes.font.font12)

  doc.text(
      infos.customer,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y + sizes.margin.Y,
  )
  doc.text(
      infos.crmv,
      sizes.margin.X + sizes.divX.px400 + sizes.margin.base,
      sizes.margin.Y * 3 + sizes.margin.base * 2,
  )
  doc.text(
      infos.supervisor,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 3 + sizes.margin.base * 2,
  )
  doc.text(
      period,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.Y,
  )
  doc.text(
      infos.field,
      sizes.margin.X + sizes.divX.px200 + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.Y,
  )
}

async function createHeaderWithImage(doc, infos, period) {
  doc.font('Helvetica')
  doc.fontSize(sizes.font.font9)

  doc
      .rect(sizes.margin.X, sizes.margin.Y,
          sizes.cell.width, sizes.cell.height30)
      .stroke()
  doc
      .rect(
          sizes.margin.X + sizes.divX.px250*2,
          (sizes.margin.Y + sizes.margin.base) * 2,
          sizes.cell.width - sizes.divX.px250*3 - sizes.margin.base,
          sizes.cell.height30,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X,
          (sizes.margin.Y + sizes.margin.base)*2,
          sizes.cell.width,
          sizes.cell.height30,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X,
          (sizes.margin.Y + sizes.margin.base) * 3 + sizes.margin.base,
          sizes.cell.width,
          sizes.cell.height30,
      )
      .stroke()
  doc
      .rect(
          sizes.margin.X + sizes.divX.px250,
          (sizes.margin.Y + sizes.margin.base)*3 +sizes.margin.base,
          sizes.cell.width - sizes.divX.px250*2 -sizes.margin.base,
          sizes.cell.height30,
      )
      .stroke()

  doc.text(
      'Nome do Estabelecimento',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y + sizes.margin.base,
  )

  doc.text(
      'CRMV',
      sizes.margin.X + sizes.divX.px250*2 + sizes.margin.base,
      sizes.margin.Y * 3 - sizes.margin.base,
  )

  doc.text(
      'Responsável Técnico',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 3 - sizes.margin.base,
  )

  doc.text(
      'Período do Relatório',
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.base,
  )

  doc.text(
      'Equipamento/Setor',
      sizes.margin.X + sizes.divX.px250 + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.base,
  )

  doc.fontSize(sizes.font.font12)

  doc.text(
      infos.customer,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y + sizes.margin.Y,
  )
  doc.text(
      infos.crmv,
      sizes.margin.X + sizes.divX.px250*2 + sizes.margin.base,
      sizes.margin.Y * 3 + sizes.margin.base * 2,
  )
  doc.text(
      infos.supervisor,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 3 + sizes.margin.base * 2,
  )
  doc.text(
      period,
      sizes.margin.X + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.Y,
  )
  doc.text(
      infos.field,
      sizes.margin.X + sizes.divX.px250 + sizes.margin.base,
      sizes.margin.Y * 4 + sizes.margin.Y,
  )
//   doc
//       .rect(sizes.margin.X+sizes.divX.px400,
//           sizes.margin.Y,
//           sizes.cell.width- sizes.divX.px400,
//           sizes.cell.height30*3)
//       .fillAndStroke('white', 'black')
//       .stroke()
  doc.fill('black')
  await processImage(doc, infos)
}

async function processImage(doc, infos) {
  let tempDir
  try {
    const timestamp = currentTime().replace(/[:/]/g, '')
    const [mimeType, base64Data] = infos.image.split(';base64,')
    if (!mimeType || !base64Data) {
      throw new Error('Invalid base64 image data')
    }

    const fileExtension = mimeType.split('/')[1]
    const imageName = `image_${timestamp}.${fileExtension}`
    tempDir = path.join(__dirname, 'temp')
    const imagePath = path.join(tempDir, imageName)

    await fs.mkdir(tempDir, {recursive: true})

    await fs.writeFile(imagePath, Buffer.from(base64Data, 'base64'))

    doc.image(imagePath, sizes.margin.X +
        sizes.divX.px400, sizes.margin.Y, {height: 90})

    const pages = doc.bufferedPageRange()

    for (let i = 0; i < pages.count; i++) {
      doc.switchToPage(i)
      doc.opacity(0.2)
      doc.image(imagePath, sizes.margin.X, sizes.margin.imageY,
          {height: sizes.cell.heightImage})
      doc.opacity(1)
    }
  } catch (error) {
    throw error
  } finally {
    await fs.rm(tempDir, {recursive: true})
  }
}

function createPageFooter(doc) {
  const pages = doc.bufferedPageRange()
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i)

    // Footer: Add page number
    const oldBottomMargin = doc.page.margins.bottom
    doc.page.margins.bottom = 0
    doc.text(
        `Pagina ${i + 1} de ${pages.count}`,
        0,
        doc.page.height - oldBottomMargin / 2,
        {align: 'right'},
    )
    doc.page.margins.bottom = oldBottomMargin
  }
}

module.exports = {
  create,
}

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
 * As larguras das colunas "Horário" e "Temp ºC" foram ajustadas.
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

  // --- ALTERAÇÃO INICIADA ---
  // Define a proporção da largura para a coluna 'Horário'. Usamos 40% do espaço.
  const horarioWidth = sizes.divX.cellSize * 0.4;
  // O restante (60%) será para a coluna 'Temp ºC'.
  // --- ALTERAÇÃO FINALIZADA ---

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
    doc
        .rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .stroke()
    doc
        .rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .stroke()
    doc
        .rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height)
        .stroke()

    // --- ALTERAÇÃO INICIADA ---
    // Desenha as linhas verticais com a nova largura para a coluna 'Horário'
    doc
        .rect(morningXStart, startY, horarioWidth, sizes.cell.height)
        .stroke()
    doc
        .rect(lateXStart, startY, horarioWidth, sizes.cell.height)
        .stroke()
    doc
        .rect(nightXStart, startY, horarioWidth, sizes.cell.height)
        .stroke()
    // --- ALTERAÇÃO FINALIZADA ---

    doc
        .rect(
            nightXStart + sizes.divX.cellSize,
            startY,
            sizes.divX.cellSize,
            sizes.cell.height,
        )
        .stroke()

    doc.text(
        item.slice(0, 5),
        sizes.margin.X + sizes.margin.base,
        startY + sizes.margin.base,
    )

    if (day.morning) {
      if (day.morning.ts === 'SM') {
        doc.text(
            day.morning.ts,
            morningXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      } else {
        doc.text(
            day.morning.ts.slice(11, 20),
            morningXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      }
      // --- ALTERAÇÃO INICIADA ---
      // Posiciona o texto da temperatura após a coluna 'Horário'
      doc.text(
          day.morning.value,
          morningXStart + horarioWidth + sizes.margin.base,
          startY + sizes.margin.base,
      )
      // --- ALTERAÇÃO FINALIZADA ---
    }

    if (day.afternoon) {
      if (day.afternoon.ts === 'SM') {
        doc.text(
            day.afternoon.ts,
            lateXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      } else {
        doc.text(
            day.afternoon.ts.slice(11, 20),
            lateXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      }
      // --- ALTERAÇÃO INICIADA ---
      doc.text(
          day.afternoon.value,
          lateXStart + horarioWidth + sizes.margin.base,
          startY + sizes.margin.base,
      )
      // --- ALTERAÇÃO FINALIZADA ---
    }

    if (day.evening) {
      if (day.evening.ts === 'SM') {
        doc.text(
            day.evening.ts,
            nightXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      } else {
        doc.text(
            day.evening.ts.slice(11, 20),
            nightXStart + sizes.margin.base,
            startY + sizes.margin.base,
        )
      }
      // --- ALTERAÇÃO INICIADA ---
      doc.text(
          day.evening.value,
          nightXStart + horarioWidth + sizes.margin.base,
          startY + sizes.margin.base,
      )
      // --- ALTERAÇÃO FINALIZADA ---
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

/**
 * FUNÇÃO MODIFICADA
 * As larguras das colunas "Horário" e "Temp ºC" foram ajustadas.
 */
function tableHeader(doc) {
  doc.fontSize(sizes.font.font12)

  const morningXStart = sizes.margin.X + sizes.divX.day
  const lateXStart = morningXStart + sizes.divX.cellSize
  const nightXStart = lateXStart + sizes.divX.cellSize
  const sizeYDiv = sizes.divY.cellSize + sizes.cell.height

  // --- ALTERAÇÃO INICIADA ---
  // Define a proporção da largura para a coluna 'Horário'. Usamos 40% do espaço.
  const horarioWidth = sizes.divX.cellSize * 0.4;
  // O restante (60%) será para a coluna 'Temp ºC'.
  const tempWidth = sizes.divX.cellSize * 0.6;
  // --- ALTERAÇÃO FINALIZADA ---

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
      sizes.margin.X + sizes.margin.base,
      sizes.divY.cellSize + sizes.margin.base,
  )
  doc
      .rect(
          sizes.margin.X,
          sizes.divY.cellSize,
          sizes.divX.day,
          sizes.cell.height * 2,
      )
      .stroke()

  doc
      .rect(
          morningXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('white', 'black')
      .stroke()
  doc.fill('black')
  doc.text(
      'Manhã',
      morningXStart + sizes.margin.word,
      sizes.divY.cellSize + sizes.margin.base,
  )

  doc
      .rect(
          morningXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // --- MANHÃ: ALTERAÇÃO INICIADA ---
  doc.text(
      'Horário',
      morningXStart + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: horarioWidth - (sizes.margin.base * 2) } // Garante que o texto não ultrapasse
  )
  doc
      .rect(morningXStart, sizeYDiv, horarioWidth, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp ºC',
      morningXStart + horarioWidth + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: tempWidth - (sizes.margin.base * 2) }
  )
  // --- MANHÃ: ALTERAÇÃO FINALIZADA ---

  doc
      .rect(
          lateXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('white', 'black')
      .stroke()
  doc.fill('black')
  doc.text(
      'Tarde',
      lateXStart + sizes.margin.word,
      sizes.divY.cellSize + sizes.margin.base,
  )

  doc
      .rect(
          lateXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // --- TARDE: ALTERAÇÃO INICIADA ---
  doc.text(
      'Horário',
      lateXStart + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: horarioWidth - (sizes.margin.base * 2) }
  )
  doc
      .rect(lateXStart, sizeYDiv, horarioWidth, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp ºC',
      lateXStart + horarioWidth + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: tempWidth - (sizes.margin.base * 2) }
  )
  // --- TARDE: ALTERAÇÃO FINALIZADA ---

  doc
      .rect(
          nightXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height,
      )
      .fillAndStroke('white', 'black')
      .stroke()
  doc.fill('black')
  doc.text(
      'Noite',
      nightXStart + sizes.margin.word,
      sizes.divY.cellSize + sizes.margin.base,
  )

  doc
      .rect(
          nightXStart,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  // --- NOITE: ALTERAÇÃO INICIADA ---
  doc.text(
      'Horário',
      nightXStart + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: horarioWidth - (sizes.margin.base * 2) }
  )
  doc
      .rect(nightXStart, sizeYDiv, horarioWidth, sizes.cell.height)
      .stroke()
  doc.text(
      'Temp ºC',
      nightXStart + horarioWidth + sizes.margin.base,
      sizeYDiv + sizes.margin.base,
    { width: tempWidth - (sizes.margin.base * 2) }
  )
  // --- NOITE: ALTERAÇÃO FINALIZADA ---

  doc
      .rect(
          nightXStart + sizes.divX.cellSize,
          sizes.divY.cellSize,
          sizes.divX.cellSize,
          sizes.cell.height * 2,
      )
      .stroke()

  doc.text(
      'Rubrica',
      nightXStart + sizes.divX.cellSize + sizes.margin.base,
      sizes.divY.cellSize + sizes.margin.base,
      {lineBreak: false},
  )

  doc.text(
      'Observações',
      nightXStart + sizes.divX.cellSize * 2 + sizes.margin.base,
      sizes.divY.cellSize + sizes.margin.base,
      {lineBreak: false},
  )
}

function createHeader(doc, infos, period) {
  doc.font('Helvetica-Bold')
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
  doc.font('Helvetica-Bold')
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
          (sizes.margin.Y + sizes.margin.base)*3+sizes.margin.base,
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

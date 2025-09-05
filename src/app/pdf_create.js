const Pdf = require('pdfkit');
const fs = require('fs').promises;
const path = require('path');
const {
  temperatureDate,
  timeStampConverter,
  timeStampConverterInverso,
  currentTime,
} = require('./utils/report');
const { emptyMessages } = require('../res/strings');
const { sizes } = require('../res/values');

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

      if (infos.image && infos.image.length > 100) {
        await createHeaderWithImage(doc, infos, period);
        doc.switchToPage(0);
      } else {
        createHeader(doc, infos, period);
      }

      createTable(finalData, doc);
      createPageFooter(doc);

      doc.end();
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      reject(error);
    }
  });
}

function createTable(data, doc) {
  tableHeader(doc);
  doc.fontSize(sizes.font.font10);
  let foundSM = false;
  let todayEmpty = false;

  const morningXStart = sizes.margin.X + sizes.divX.day;
  const lateXStart = morningXStart + sizes.divX.cellSize;
  const nightXStart = lateXStart + sizes.divX.cellSize;
  let lineCount = 0;
  let handler = 0;
  let aux = false;
  let endTableY = 0;

  Object.keys(data).forEach((item, index) => {
    const startY =
      index > 29
        ? 145 + sizes.cell.height * (handler + 1)
        : 150 + sizes.cell.height * (index + 1);

    if (index > 29) handler++;

    endTableY = startY;
    const day = data[item];
    lineCount++;

    doc.rect(sizes.margin.X, startY, sizes.cell.width, sizes.cell.height).stroke();
    
    doc.rect(morningXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke();
    doc.rect(lateXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke();
    doc.rect(nightXStart, startY, sizes.divX.cellSize, sizes.cell.height).stroke();

    doc.rect(morningXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
    doc.rect(lateXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
    doc.rect(nightXStart, startY, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
    doc.rect(nightXStart + sizes.divX.cellSize, startY, 80, sizes.cell.height).stroke();

    doc.fill('black');

    doc.text(
      item.slice(0, 5),
      sizes.margin.X + 2 + sizes.margin.base,
      startY + 2 + sizes.margin.base,
    );

    const textY = startY + 2 + sizes.margin.base;
    const halfCellWidth = sizes.divX.cellSize / 2;

    if (day.morning) {
      const tsText = day.morning.ts === 'SM' ? 'SM' : day.morning.ts.slice(11, 20);
      doc.text(tsText, morningXStart, textY, {
        width: halfCellWidth,
        align: 'center',
      });
      doc.text(day.morning.value, morningXStart + halfCellWidth, textY, {
        width: halfCellWidth,
        align: 'center',
      });
    }

    if (day.afternoon) {
      const tsText = day.afternoon.ts === 'SM' ? 'SM' : day.afternoon.ts.slice(11, 20);
      doc.text(tsText, lateXStart, textY, {
        width: halfCellWidth,
        align: 'center',
      });
      doc.text(day.afternoon.value, lateXStart + halfCellWidth, textY, {
        width: halfCellWidth,
        align: 'center',
      });
    }

    if (day.evening) {
      const tsText = day.evening.ts === 'SM' ? 'SM' : day.evening.ts.slice(11, 20);
      doc.text(tsText, nightXStart, textY, {
        width: halfCellWidth,
        align: 'center',
      });
      doc.text(day.evening.value, nightXStart + halfCellWidth, textY, {
        width: halfCellWidth,
        align: 'center',
      });
    }

    if (day.morning && day.morning.ts.startsWith('SM')) {
      foundSM = true;
    }

    if (day.afternoon && day.afternoon.ts.startsWith('SM')) {
      foundSM = true;
    }

    if (day.evening && day.evening.ts.startsWith('SM')) {
      foundSM = true;
    }
    if (
      index === Object.keys(data).length - 1 &&
      ((day.morning && day.morning.value.endsWith('**')) ||
        (day.afternoon && day.afternoon.value.endsWith('**')) ||
        (day.evening && day.evening.value.endsWith('**')))
    ) {
      todayEmpty = true;
    }

    if (lineCount > 29 && aux === false) {
      aux = true;
      doc.switchToPage(1);
    }
  });

  if (foundSM) {
    doc.moveDown();
    doc.text(
      emptyMessages.smStatusCaption,
      sizes.margin.X,
    );
  }
  if (foundSM || todayEmpty) {
    doc.moveDown();
    doc.fontSize(sizes.font.font11);
    doc.text(emptyMessages.emptyDataInModel, sizes.margin.X);
  }

  if (todayEmpty) {
    doc.moveDown();
    doc.text(emptyMessages.currentRequired, sizes.margin.X);
  }
}

function tableHeader(doc) {
  doc.font('Helvetica-Bold').fontSize(sizes.font.font11);

  const morningXStart = sizes.margin.X + sizes.divX.day;
  const lateXStart = morningXStart + sizes.divX.cellSize;
  const nightXStart = lateXStart + sizes.divX.cellSize;
  const sizeYDiv = sizes.divY.cellSize + sizes.cell.height;

  doc.rect(sizes.margin.X, sizes.divY.cellSize, sizes.cell.width, sizes.cell.height * 2).stroke();
  doc.text('Dia', sizes.margin.X + 6 + sizes.margin.base, sizes.divY.cellSize + 12 + sizes.margin.base);
  doc.rect(sizes.margin.X, sizes.divY.cellSize, sizes.divX.day, sizes.cell.height * 2).stroke();

  // Manhã
  doc.rect(morningXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Manhã', morningXStart * 1.20 + sizes.margin.word, sizes.divY.cellSize + 2 + sizes.margin.base);
  doc.rect(morningXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height * 2).stroke();
  doc.rect(morningXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Horário', morningXStart + 8.5 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);
  doc.rect(morningXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
  doc.text('Temp. (ºC)', morningXStart + sizes.divX.cellSize * 0.48 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);

  // Tarde
  doc.rect(lateXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Tarde', lateXStart * 1.10 + sizes.margin.word, sizes.divY.cellSize + 2 + sizes.margin.base);
  doc.rect(lateXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height * 2).stroke();
  doc.rect(lateXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Horário', lateXStart + 8.5 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);
  doc.rect(lateXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
  doc.text('Temp. (ºC)', lateXStart + sizes.divX.cellSize * 0.48 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);

  // Noite
  doc.rect(nightXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Noite', nightXStart * 1.05 + sizes.margin.word, sizes.divY.cellSize + 2 + sizes.margin.base);
  doc.rect(nightXStart, sizes.divY.cellSize, sizes.divX.cellSize, sizes.cell.height * 2).stroke();
  doc.rect(nightXStart, sizeYDiv, sizes.divX.cellSize, sizes.cell.height).stroke();
  doc.fill('black');
  doc.text('Horário', nightXStart + 8.5 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);
  doc.rect(nightXStart, sizeYDiv, sizes.divX.cellSize / 2, sizes.cell.height).stroke();
  doc.text('Temp. (ºC)', nightXStart + sizes.divX.cellSize * 0.48 + sizes.margin.base, sizeYDiv + 2 + sizes.margin.base);

  // Rubrica e Observações (Layout Original)
  doc.rect(nightXStart + sizes.divX.cellSize, sizes.divY.cellSize, 80, sizes.cell.height * 2).stroke();
  doc.text('Rubrica', nightXStart + sizes.divX.cellSize + 15 + sizes.margin.base, sizes.divY.cellSize + 12 + sizes.margin.base, { lineBreak: false });
  // AJUSTADO: Posição X do título 'Observações' movida para a esquerda
  doc.text('Observações', nightXStart + sizes.divX.cellSize * 2 - 43 + sizes.margin.base, sizes.divY.cellSize + 12 + sizes.margin.base, { lineBreak: false });
  
  // Retorna para fonte normal
  doc.font('Helvetica');
}

function createHeader(doc, infos, period) {
  // Títulos em negrito
  doc.font('Helvetica-Bold').fontSize(sizes.font.font11);
  doc.text('Nome do Estabelecimento', sizes.margin.X + sizes.margin.base, sizes.margin.Y + sizes.margin.base);
  doc.text('Responsável Técnico', sizes.margin.X + sizes.margin.base, sizes.margin.Y * 3 - sizes.margin.base);
  doc.text('Período do Relatório', sizes.margin.X + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.base);
  doc.text('Equipamento/Setor', sizes.margin.X + sizes.divX.px200 + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.base);
  doc.text('CRMV', sizes.margin.X + sizes.divX.px400 + sizes.margin.base, sizes.margin.Y * 3 - sizes.margin.base);
  
  // Desenho da estrutura do cabeçalho
  doc.rect(sizes.margin.X, sizes.margin.Y, sizes.cell.width, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X + sizes.divX.px400, (sizes.margin.Y + sizes.margin.base) * 2, sizes.cell.width - sizes.divX.px400, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X, sizes.margin.Y, sizes.cell.width, sizes.cell.height30 * 2).stroke();
  doc.rect(sizes.margin.X, sizes.margin.Y, sizes.cell.width, sizes.cell.height30 * 3).stroke();
  doc.rect(sizes.margin.X + sizes.divX.px200, sizes.margin.Y * 4, sizes.cell.width - sizes.divX.px200, sizes.cell.height30).stroke();
  
  // Retorna para fonte normal para o conteúdo
  doc.font('Helvetica');
  doc.fontSize(sizes.font.font12);
  doc.text(infos.customer, sizes.margin.X + sizes.margin.base, sizes.margin.Y + sizes.margin.Y);
  doc.text(infos.crmv, sizes.margin.X + sizes.divX.px400 + sizes.margin.base, sizes.margin.Y * 3 + sizes.margin.base * 2);
  doc.text(infos.supervisor, sizes.margin.X + sizes.margin.base, sizes.margin.Y * 3 + sizes.margin.base * 2);
  doc.text(period, sizes.margin.X + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.Y);
  doc.text(infos.field, sizes.margin.X + sizes.divX.px200 + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.Y);
}

async function createHeaderWithImage(doc, infos, period) {
  // Títulos em negrito
  doc.font('Helvetica-Bold').fontSize(sizes.font.font11);
  doc.text('Nome do Estabelecimento', sizes.margin.X + sizes.margin.base, sizes.margin.Y + sizes.margin.base);
  doc.text('Responsável Técnico', sizes.margin.X + sizes.margin.base, sizes.margin.Y * 3 - sizes.margin.base);
  doc.text('Período do Relatório', sizes.margin.X + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.base);
  doc.text('Equipamento/Setor', sizes.margin.X + sizes.divX.px250 + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.base);
  doc.text('CRMV', sizes.margin.X + sizes.divX.px250 * 2 + sizes.margin.base, sizes.margin.Y * 3 - sizes.margin.base);

  // Desenho da estrutura
  doc.rect(sizes.margin.X, sizes.margin.Y, sizes.cell.width, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X + sizes.divX.px250 * 2, (sizes.margin.Y + sizes.margin.base) * 2, sizes.cell.width - sizes.divX.px250 * 3 - sizes.margin.base, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X, (sizes.margin.Y + sizes.margin.base) * 2, sizes.cell.width, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X, (sizes.margin.Y + sizes.margin.base) * 3 + sizes.margin.base, sizes.cell.width, sizes.cell.height30).stroke();
  doc.rect(sizes.margin.X + sizes.divX.px250, (sizes.margin.Y + sizes.margin.base) * 3 + sizes.margin.base, sizes.cell.width - sizes.divX.px250 * 2 - sizes.margin.base, sizes.cell.height30).stroke();

  // Retorna para fonte normal para o conteúdo
  doc.font('Helvetica');
  doc.fontSize(sizes.font.font12);
  doc.text(infos.customer, sizes.margin.X + sizes.margin.base, sizes.margin.Y + sizes.margin.Y);
  doc.text(infos.crmv, sizes.margin.X + sizes.divX.px250 * 2 + sizes.margin.base, sizes.margin.Y * 3 + sizes.margin.base * 2);
  doc.text(infos.supervisor, sizes.margin.X + sizes.margin.base, sizes.margin.Y * 3 + sizes.margin.base * 2);
  doc.text(period, sizes.margin.X + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.Y);
  doc.text(infos.field, sizes.margin.X + sizes.divX.px250 + sizes.margin.base, sizes.margin.Y * 4 + sizes.margin.Y);
  
  // Caixa da imagem
  doc.rect(sizes.margin.X + sizes.divX.px400, sizes.margin.Y, sizes.cell.width - sizes.divX.px400, sizes.cell.height30 * 3).fillAndStroke('white', 'black');
  doc.fill('black');
  await processImage(doc, infos);
}

async function processImage(doc, infos) {
  let tempDir;
  try {
    const timestamp = currentTime().replace(/[:/]/g, '');
    const [mimeType, base64Data] = infos.image.split(';base64,');
    if (!mimeType || !base64Data) {
      throw new Error('Invalid base64 image data');
    }

    const fileExtension = mimeType.split('/')[1];
    const imageName = `image_${timestamp}.${fileExtension}`;
    tempDir = path.join(__dirname, 'temp');
    const imagePath = path.join(tempDir, imageName);

    await fs.mkdir(tempDir, { recursive: true });

    await fs.writeFile(imagePath, Buffer.from(base64Data, 'base64'));

    // Define a área total para o logo (o container branco)
    const logoContainer = {
      x: sizes.margin.X + sizes.divX.px400,
      y: sizes.margin.Y,
      width: sizes.cell.width - sizes.divX.px400,
      height: sizes.cell.height30 * 3
    };

    const padding = 5; // Define uma margem interna de 5 pontos

    // A imagem será posicionada dentro do container, considerando o padding.
    // A opção 'fit' garante que a proporção da imagem seja MANTIDA.
    doc.image(imagePath, logoContainer.x + padding, logoContainer.y + padding, {
      fit: [logoContainer.width - (padding * 2), logoContainer.height - (padding * 2)],
      align: 'center',
      valign: 'center'
    });

  } catch (error) {
    throw error;
  } finally {
    if (tempDir) {
      await fs.rm(tempDir, { recursive: true, force: true }).catch(err => console.error(`Failed to remove temp directory: ${err}`));
    }
  }
}

function createPageFooter(doc) {
  const pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i);

    const oldBottomMargin = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.fontSize(8).text(
      `Página ${i + 1} de ${pages.count}`,
      0,
      doc.page.height - oldBottomMargin / 2,
      { align: 'right', width: doc.page.width - 50 }
    );
    doc.page.margins.bottom = oldBottomMargin;
  }
}

module.exports = {
  create,
};

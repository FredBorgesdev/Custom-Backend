const { PDFDocument, rgb } = require('pdf-lib');


async function create(data) {
    const doc = await PDFDocument.create();
    const page = doc.addPage([600, 800]);

    const  nomeEstabelecimento = data.nomeEstabelecimento;
    const crmv = data.crmv;
    const setor = data.setor
    const dados =  data.dados
    const mesVigente = new Date().getMonth() + 1;

    page.setFontSize(12);

    const headerText = `Nome do Estabelecimento: ${nomeEstabelecimento}\nCRMV: ${crmv}\nMês Vigente: ${mesVigente}\nSetor: ${setor}`;
    page.drawText(headerText, { x: 50, y: 750 });

    const tableHeaders = ['Dia', 'Temperatura Mínima', 'Temperatura Máxima', 'Observações'];

    const tableData = [tableHeaders, ...dados.map(item => [item.dia, item.tempMin, item.tempMax, item.observacoes])];
    drawTable(page, tableData, 50, 650, 30, rgb(0, 0, 0));


    const pdfBytes = await doc.save();

    return pdfBytes;
}
function drawTable(page, data, x, y, lineHeight, color) {
    const fontSize = 12;

    page.setFontSize(fontSize);

    const cellWidth = 150;
    const cellHeight = lineHeight;

    data.forEach((row, rowIndex) => {
        row.forEach((cell, columnIndex) => {
            const cellX = x + columnIndex * cellWidth;
            const cellY = y - rowIndex * cellHeight;

            // Desenha a célula
            page.drawRectangle({
                x: cellX,
                y: cellY,
                width: cellWidth,
                height: cellHeight,
                borderColor: color,
                borderWidth: 1,
            });

            // Escreve o texto
            page.drawText(cell, {
                x: cellX + 5, // Adiciona margem interna
                y: cellY - 15, // Ajusta a posição vertical
                size: fontSize,
                color,
            });
        });
    });
}

module.exports = {
    create
}

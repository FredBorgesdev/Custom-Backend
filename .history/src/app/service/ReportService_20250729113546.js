const fetchCustom = require('./Fetch');
const Temperature = require('../models/Temperature.js');
const { REPORT_SERVICE } = require('../../urls.js');
const { reportService } = require('../../res/strings.js');
const validator = require('../validators/ReportResponseValidate.js');
const { NoContentError, InternalServerError, UnidentifiedError } = require('../middleware/CustomErrors.js');

class ReportService {
  async fetchTemperature(id, startTs, endTs, sensor, token) {
    console.log(`ReportService: Buscando telemetria para ID: ${id}, Sensor: ${sensor}, Período: ${startTs}-${endTs}`);
    try {
      const query = new URLSearchParams({
        'keys': sensor,
        'startTs': startTs,
        'endTs': endTs,
      });
      // A URLSearchParams já formata os parâmetros corretamente, incluindo codificação.
      const url = REPORT_SERVICE.TELEMETRY + id + REPORT_SERVICE.VALUE_TS + query.toString() + '&limit=9000&orderBy=ASC';
      console.log('ReportService: URL de telemetria gerada:', url);

      const options = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        }
      };

      // Confirme o que 'fetchCustom' espera: se ele já injeta o token do segundo argumento nos headers,
      // então o 'Authorization' em 'options.headers' é redundante, mas não deve causar problemas.
      console.log('ReportService: Chamando fetchCustom para telemetria...');
      const response = await fetchCustom(url, token, options, 'GET');
      console.log(`ReportService: Resposta de telemetria - Status: ${response.status} (${response.statusText})`);

      if (response.ok) {
        const data = await response.json();
        console.log('ReportService: Dados JSON da telemetria recebidos. Validando...');
        const result = await validator(data);

        if (result.valid.valueOf()) {
          console.log('ReportService: Dados de telemetria validados com sucesso.');
          const temp = data[sensor].map((item) => new Temperature(item.ts, item.value));
          return temp;
        } else {
          console.error('ReportService: Validação dos dados de telemetria falhou:', result.errors);
          throw new NoContentError(result.errors.join(', ')); // Passa os erros formatados
        }
      } else {
        // Loga mais detalhes em caso de erro na resposta HTTP
        const errorText = await response.text(); // Tenta ler o corpo do erro
        console.error(`ReportService: Erro ao buscar telemetria do ThingsBoard: Status ${response.status} - ${response.statusText}. Corpo do erro: ${errorText}`);
        // Lança um erro customizado mais apropriado
        if (response.status === 401 || response.status === 403) {
          throw new UnidentifiedError(response.status, `Autenticação ou Permissão negada no ThingsBoard. Verifique o token ou as permissões.`);
        } else if (response.status === 404) {
          throw new NoContentError(`Dados não encontrados no ThingsBoard (ID do dispositivo ou sensor inválido/sem dados).`);
        } else if (response.status === 400) {
          throw new InternalServerError(`Requisição inválida para o ThingsBoard (bad request): ${errorText}`);
        }
        throw new InternalServerError(`Erro inesperado do ThingsBoard ao buscar telemetria: ${response.status} - ${response.statusText}`);
      }
    } catch (error) {
      console.error('ReportService: Erro na função fetchTemperature:', error.message || error);
      // Re-lança o erro para que o ReportController possa tratá-lo adequadamente
      if (error instanceof NoContentError || error instanceof InternalServerError || error instanceof UnidentifiedError) {
        throw error; // Já é um erro customizado, apenas re-lança
      }
      throw new InternalServerError('Erro interno ao processar requisição de telemetria.'); // Lança um erro genérico para outros casos
    }
  }

  async postReport(id, startTs, endTs, sensor, token) {
    console.log(`ReportService: Postando relatório/alarme para ID: ${id}`);
    try {
      const query = {
        'keys': sensor,
        'startTs': startTs,
        'endTs': endTs,
      };
      const body = {
        name: reportService.name,
        type: reportService.type,
        severity: reportService.severityMinor,
        originator: {
          id: id,
          entityType: 'DEVICE',
        },
        details: {
          query: query,
        },
        acknowledged: true,
        cleared: true,
      };

      const options = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      };
      console.log('ReportService: Chamando fetchCustom para postar alarme...');
      const response = await fetchCustom(REPORT_SERVICE.ALARM, token, options, 'POST');
      console.log(`ReportService: Resposta de postagem de alarme - Status: ${response.status} (${response.statusText})`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`ReportService: Erro ao postar alarme no ThingsBoard: Status ${response.status} - ${response.statusText}. Corpo do erro: ${errorText}`);
        if (response.status === 401 || response.status === 403) {
          throw new UnidentifiedError(response.status, `Autenticação ou Permissão negada no ThingsBoard ao postar alarme.`);
        } else if (response.status === 400) {
          throw new InternalServerError(`Requisição inválida para o ThingsBoard ao postar alarme (bad request): ${errorText}`);
        }
        throw new UnidentifiedError(response.status, response.statusText);
      }
      console.log('ReportService: Alarme postado com sucesso.');
    } catch (error) {
      console.error('ReportService: Erro na função postReport:', error.message || error);
      // Re-lança o erro para que o ReportController possa tratá-lo adequadamente
      if (error instanceof NoContentError || error instanceof InternalServerError || error instanceof UnidentifiedError) {
        throw error;
      }
      throw new InternalServerError('Erro interno ao processar postagem de relatório/alarme.');
    }
  }
}
module.exports = new ReportService();
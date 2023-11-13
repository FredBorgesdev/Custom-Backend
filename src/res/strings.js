/* eslint-disable max-len */
module.exports = {
  errorMessages: {
    notFound: 'Página não encontrada.',
    internalServerError: 'Ocorreu um erro interno do servidor.',
    mqttDataInputError: 'Dados não estão corretamente definidos.',
    mqttConnectionError: 'O client MQTT não está conectado.',
    mqttPublicationError: 'Falha ao publicar dados.',
    mqttDeviceError: 'Dispositivo não está vinculado à mensagem.',
    mqttReconnectionLimitError: 'Limite de tentativas de reconexão atingido.',
    authenticationError: 'Falha ao autenticar usuário.',
  },
  emptyMessages: {
    smStatusCaption: 'SM: Sem medição encontrada no período',
    currentRequired:
      '** Até ao momento, não foi disponibilizada a informação relativa ao horário estipulado para a realização da medição em questão. Existe discrepância entre o horário atual, e o horário previsto para a coleta.',
    emptyDataInModel:
      '* Gostaríamos de informar que um alerta preventivo foi gerado devido à ausência de transmissão de dados no ponto de coleta. Este problema teve atenção imediata para garantir que a coleta e transmissão de dados foram retomadas.',
  },
  successMessages: {
    mqttPublicationSuccess: 'Dados publicados com sucesso!',
    mqttConnectionSuccess: 'Conectado ao broker MQTT.',
    reportPublicationSuccess: 'Sucesso ao gerar e enviar relatório!',
  },
  emailServiceStrings: {
    reportEmailSubject: 'Iotew - Novo relatório de auditoria',
    reportEmailMessage: `Está anexo abaixo o relatório de auditoria solicitado em:`,
  },
  reportService: {
    name: 'Follow Up Report',
    type: 'Follow Up Report',
    severityMinor: 'MINOR',
  },
}

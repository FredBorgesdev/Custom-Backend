module.exports = {
  errorMessages: {
    notFound: "Erro: página não encontrada.",
    internalServerError: "Erro: ocorreu um erro interno do servidor.",
    mqttDataInputError: "Erro: dados não estão corretamente definidos!",
    mqttConnectionError: "Erro: o client MQTT não está conectado!",
    mqttPublicationError: "Erro: falha ao publicar dados!",
    mqttDeviceError: "Erro: Dispositivo está vinculado à mensagem.",
  },
  emptyMessages: {
    smStatusCaption: "SM: Sem medição encontrada no período",
    currentRequired:
      "** Até ao momento, não foi disponibilizada a informação relativa ao horário estipulado para a realização da medição em questão. Existe discrepância entre o horário atual, e o horário previsto para a coleta.",
    emptyDataInModel:
      "* Gostaríamos de informar que um alerta preventivo foi gerado devido à ausência de transmissão de dados no ponto de coleta. Este problema teve atenção imediata para garantir que a coleta e transmissão de dados foram retomadas.",
  },
  successMessages: {
    mqttPublicationSuccess: "Dados publicados com sucesso!",
    mqttConnectionSuccess: "Conectado ao broker MQTT.",
  },
};
const fetch = require('node-fetch');
const Temperature =require("../models/Temperature.js")
//import { BASE_TB_URL, TELEMETRY, VALUE_TS } from "../../urls"
const url = require("../../urls")

// Função para fazer a requisição e usar a resposta
class Service {
    async fetchTemperature(id, startTs, endTs) {
        try {
            const query = new URLSearchParams(
                ['keys', 'temperature']
                ['startTS', startTs],
                ['endTs', endTs])
            const response = await fetch(url.BASE_TB_URL + url.TELEMETRY + '/DEVICE/' + id + url.VALUE_TS + query,{
                method: 'GET'
            });
            const responseData = await response.json();

            // Supondo que o response contenha informações de temperatura e timestamp
            const temperature = Temperature(responseData.value, responseData.ts);
            console.log('Temperature:', temperature);
        } catch (error) {
            console.error('Error fetching temperature data:', error.message);
        }
    }

}
module.exports = new Service()

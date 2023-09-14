const fetch = require('node-fetch');
const Temperature = require("../models/Temperature.js")
const url = require("../../urls")
const auth = require('../middleware/auth.js');
const { error } = require('pdf-lib');



class Service {
    async fetchTemperature(id, startTs, endTs, sensor) {
        const accessToken = auth.getAccessToken()
        try {
            const query = new URLSearchParams({
                'keys': sensor,
                'startTs': startTs,
                'endTs': endTs
            })
            const response = await fetch(url.TELEMETRY + '/DEVICE/' + id + url.VALUE_TS + query + "&limit=9000&orderBy=ASC", {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                },
            })
            if (response.ok) {
                const data = await response.json()
                let temp = ''
                temp = data.Temp_S1.map(item => new Temperature(item.ts, item.value))

                return temp
            } else {
                return error
            }
        } catch (error) {
            console.error('Error fetching temperature data:', error)
        }
    }

}
module.exports = new Service()

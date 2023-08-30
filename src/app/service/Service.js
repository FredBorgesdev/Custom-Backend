const fetch = require('node-fetch');
const Temperature = require("../models/Temperature.js")
const url = require("../../urls")

class Service {
    async fetchTemperature(id, startTs, endTs, token) {
        try {
            const query = new URLSearchParams({
                'keys': 'temperature',
                'startTs': startTs,
                'endTs': endTs
            })
            const response = await fetch(url.TELEMETRY + '/DEVICE/' + id + url.VALUE_TS + query, {
                method: 'GET',
                headers: {
                    'accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            })
            const responseData = await response.json()

            let temp = responseData.temperature.map(item => new Temperature(item.ts, item.value))
            console.log(temp)

            return temp
        } catch (error) {
            console.error('Error fetching temperature data:', error)
        }
    }


    //TODO: implementar login
    async loginTB(user, pwd) {

        try {
            const response = await fetch(url.LOGIN_TB, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 'username': user, 'password': pwd }),
            })

            const responseData = await response.json()
            console.log(responseData)

        } catch (error) {
            console.error('Error fetching Login data:', error.message)

        }
    }

}
module.exports = new Service()

const fetch = require('node-fetch');
const Temperature = require("../models/Temperature.js")
const { TELEMETRY, VALUE_TS } = require("../../urls")
const { getAccessToken } = require('../middleware/auth.js');
const validator = require("../validators/ReportResponseValidate.js")
const { NoContentError, InternalServerError } = require("../middleware/CustomErrors.js")


class Service {
    async fetchTemperature(id, startTs, endTs, sensor, token) {
        try {
            const query = new URLSearchParams({
                'keys': sensor,
                'startTs': startTs,
                'endTs': endTs
            })
            const response = await fetch(TELEMETRY + id + VALUE_TS + query + "&limit=9000&orderBy=ASC", {
                method: 'GET',
                headers: {
                    'X-Authorization': `Bearer ${token}`
                },
            })
            if (response.ok) {
                const data = await response.json()
                const result = await validator(data)

                if (result.valid.valueOf()) {
                    const temp = data[sensor].map(item => new Temperature(item.ts, item.value));
                    return temp
                }
                else {
                    throw new NoContentError(result.errors)
                }
            } else {
                throw new InternalServerError()
            }
        } catch (error) {
            throw error
        }
    }

}
module.exports = new Service()

const fetchCustom = require('./Fetch')
const Temperature = require('../models/Temperature.js')
const {REPORT_SERVICE} = require('../../urls.js')
const {reportService} = require('../../res/strings.js')
const validator = require('../validators/ReportResponseValidate.js')
const {NoContentError, InternalServerError,
  UnidentifiedError} = require('../middleware/CustomErrors.js')


class ReportService {
  async fetchTemperature(id, startTs, endTs, sensor, token) {
    try {
      const query = new URLSearchParams({
        'keys': sensor,
        'startTs': startTs,
        'endTs': endTs,
      })
      const url = REPORT_SERVICE.TELEMETRY + id +
        REPORT_SERVICE.VALUE_TS + query + '&limit=9000&orderBy=ASC'

      // Aqui adiciona o header Authorization junto com outros headers que quiser
      const options = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        }
      }

      const response = await fetchCustom(url, token, options, 'GET')
      if (response.ok) {
        const data = await response.json()
        const result = await validator(data)

        if (result.valid.valueOf()) {
          const temp = data[sensor].map((item) =>
            new Temperature(item.ts, item.value))
          return temp
        } else {
          throw new NoContentError(result.errors)
        }
      } else {
        throw new InternalServerError()
      }
    } catch (error) {
      return error
    }
  }

  async postReport(id, startTs, endTs, sensor, token) {
    try {
      const query = {
        'keys': sensor,
        'startTs': startTs,
        'endTs': endTs,
      }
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
      }

      // Aqui adiciona o header Authorization junto com outros headers
      const options = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }
      const response = await fetchCustom(REPORT_SERVICE.ALARM,
          token, options, 'POST')

      if (!response.ok) {
        throw new UnidentifiedError(response.status, response.statusText)
      }
    } catch (error) {
      return error
    }
  }
}
module.exports = new ReportService()

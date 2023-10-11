const BASE_PORT = '3000'
const BASE_API = '/api/v2'
const BASE_PLUGIN = '/plugins'
const BASE_URL = `app.iotew.com.br`
const BASE_TB_URL = `https://app.iotew.com.br/api`
//todo: add level to 'report' to endpoint generic
const REPORT_URL = ''
REPORT: {

}
module.exports = {
    REPORT: `/report/generate`,
    TELEMETRY: `${BASE_TB_URL}${BASE_PLUGIN}/telemetry/DEVICE/`,
    LOGIN_TB: `${BASE_TB_URL}/auth/login`,
    REFRESH_TB: `${BASE_TB_URL}/auth/token`,
    VALUE_TS: '/values/timeseries?',
    BASE_API,
    BASE_TB_URL,
    BASE_PORT,
    BASE_URL,
    NOTHING: ``
}

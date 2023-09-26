const BASE_PORT = '3000'
const BASE_API = 'https://srv.iotew.com.br/api'
const BASE_PLUGIN = '/plugins'
const BASE_TB_URL = `http://app.iotew.com.br${BASE_API}`
module.exports = {
    REPORT: `/report`,
    TELEMETRY:`${BASE_TB_URL}${BASE_PLUGIN}/telemetry/DEVICE/`,
    LOGIN_TB: `${BASE_TB_URL}/auth/login`,
    REFRESH_TB: `${BASE_TB_URL}/auth/token`,
    VALUE_TS: '/values/timeseries?',
    BASE_API,
    BASE_TB_URL,
    BASE_PORT,
    NOTHING:``
}

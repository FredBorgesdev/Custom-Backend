const BASE_PORT = '3000'
const BASE_API = '/api/v2'
const BASE_PLUGIN = '/plugins'
const BASE_URL = `localhost`
const BASE_TB_URL = `localhost/api`;
//todo: add level to 'report' to endpoint generic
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
    MQTT_URL: '/mqtt',
    NOTHING: ``
}

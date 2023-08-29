const BASE_TB_PORT = ':43'
const BASE_API = '/api'
const BASE_PLUGIN = BASE_API+'/plugins'
const BASE_TB_URL = `http://app.iotew.com.br${BASE_TB_PORT}${BASE_PLUGIN}`
module.exports = {
    REPORT: `/report`,
    TELEMETRY:'/telemetry',
    VALUE_TS: '/values/timeseries',
    BASE_API,
    BASE_TB_URL,
    NOTHING:``
}

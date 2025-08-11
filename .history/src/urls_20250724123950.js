const BASE_URL = 'app.iotew.com.br'
const BASE_TB_URL = `https://${BASE_URL}/api`
const BASE_API = '/api/itw'
const BASE_PLUGIN = '/plugins'

module.exports = {
  BASE_PORT: 3000,
  BASE_API,
  BASE_TB_URL,
  BASE_URL,
  REPORT: {
    GENERATE: '/report/generate',

  },
  REGISTER_DATA: {
    PAYLOAD: '/prototype/payload',
    VIEW: '/prototype/timeseries',
  },
  REPORT_SERVICE: {
    TELEMETRY: `${BASE_TB_URL}${BASE_PLUGIN}/telemetry/DEVICE/`,
    ALARM: `${BASE_TB_URL}/alarm`,
    VALUE_TS: '/values/timeseries?',
  },
    
  PROTOTYPE_HOOK: {
    API_HOOK: `${BASE_API}/hook/telemetry`
  },
  LOGIN_TB: `${BASE_TB_URL}/auth/login`,
  REFRESH_TB: `${BASE_TB_URL}/auth/token`,
  MQTT_URL: '/mqtt',
  NOTHING: ``,
}


const BASE_URL = 'app.iotew.com.br';
const BASE_TB_URL = `https://${BASE_URL}/api`;
const BASE_API = '/api/itw';
const BASE_PLUGIN = '/plugins';

module.exports = {
    BASE_PORT: 3000,
    BASE_API,
    BASE_TB_URL,
    BASE_URL,
    REPORT: {
        GENERATE: '/report/generate',

    },
    PROTOTYPE: {
        PAYLOAD: '/prototype/payload',
        VIEW: '/prototype/timeseries'
    },
    REPORT_SERVICE:{
        TELEMETRY: `${BASE_TB_URL}${BASE_PLUGIN}/telemetry/DEVICE/`,
        ALARM: `${BASE_TB_URL}/alarm`,
        VALUE_TS: '/values/timeseries?'
    },
    PROTOTYPE_SERVICE:{
        
    },
    LOGIN_TB: `${BASE_TB_URL}/auth/login`,
    REFRESH_TB: `${BASE_TB_URL}/auth/token`,
    VALUE_TS: '/values/timeseries?',
    MQTT_URL: '/mqtt',
    NOTHING: ``
}


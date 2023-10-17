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
    TELEMETRY: `${BASE_TB_URL}${BASE_PLUGIN}/telemetry/DEVICE/`,
    LOGIN_TB: `${BASE_TB_URL}/auth/login`,
    REFRESH_TB: `${BASE_TB_URL}/auth/token`,
    VALUE_TS: '/values/timeseries?',

    BASE_API,
    BASE_TB_URL,
    BASE_PORT,
    BASE_URL,
    MQTT_URL: "/mqtt",
    NOTHING: ``
}


const { timeStampConverter, addCelsius } = require("../../utils");

class Temperature {
    constructor(ts,value) {
        this.ts = timeStampConverter(ts);
        this.value = addCelsius(value);
    }
}

module.exports = Temperature

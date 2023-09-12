const timeStampConverter = require("../../utils")

class Temperature {
    constructor(ts,value) {
        this.ts = timeStampConverter.timeStampConverter(ts);
        this.value = value;
    }
}

module.exports = Temperature

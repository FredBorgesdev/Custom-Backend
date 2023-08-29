const timeStampConverter = require("../../utils")

class Temperature {
    constructor(value, ts) {
        this.value = value;
        this.ts = timeStampConverter.timeStampConverter(ts);
    }
}

module.exports = new Temperature()

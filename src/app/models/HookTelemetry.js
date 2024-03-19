class HookTelemetry {
    constructor(modemId, idType, dateTime, serverDateTime, chassis, lat, lng, kmh, acc, isOn, svu, rpm, in1, in2) {
        this.modemId = modemId 
        this.idType = idType 
        this.dateTime = dateTime 
        this.serverDateTime = serverDateTime 
        this.chassis = chassis 
        this.lat = lat 
        this.lng = lng 
        this.kmh = kmh 
        this.acc = acc 
        this.isOn = isOn 
        this.data = new HookDataTelemetry(svu, rpm, in1, in2) 
    }
}

class HookDataTelemetry {
    constructor(svu, rpm, in1, in2) {
        this.svu = svu 
        this.rpm = rpm 
        this.in1 = in1 
        this.in2 = in2 
    }
}

module.exports = HookTelemetry 

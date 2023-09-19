
class ReportRequest {
    constructor(id, startTs, endTs, sensor, customer, field, crmv, supervisor) {
        this.id = id
        this.startTs = startTs
        this.endTs = endTs
        this.sensor = sensor
        this.customer = customer
        this.field = field
        this.crmv = crmv
        this.supervisor = supervisor
    }
}
module.exports = ReportRequest
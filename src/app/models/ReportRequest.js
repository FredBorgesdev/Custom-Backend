
class ReportRequest {
    constructor(id, startTs, endTs, sensor, customer, field, crmv, supervisor,token) {
        this.id = id
        this.startTs = startTs
        this.endTs = endTs
        this.sensor = sensor
        this.customer = customer
        this.field = field
        this.crmv = crmv
        this.supervisor = supervisor
        this.token = token
    }
}
module.exports = ReportRequest
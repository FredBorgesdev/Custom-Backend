const {Model, Sequelize} = require('sequelize')
const {timeStampConverter, addCelsius} = require('../../utils')


class Temperature extends Model {
  static init(sequelize) {
    super.init({
      ts: Sequelize.STRING,
      value: Sequelize.STRING,
    }, {
      sequelize,
    })
    return this
  }
  // constructor(ts, value) {
  //   this.ts = timeStampConverter(ts)
  //   this.value = addCelsius(value)
  // }
}

module.exports = Temperature

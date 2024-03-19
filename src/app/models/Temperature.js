// const {Model, DataTypes} = require('sequelize')
const {timeStampConverter, addCelsius} = require('../utils/report')

module.exports = class Temperature {
  // static init(sequelize) {
  //   super.init({
  //     ts: DataTypes.STRING,
  //     value: DataTypes.STRING,
  //   },
  //   {
  //     sequelize,
  //   })
  //   return this
  // }
  constructor(ts, value) {
    this.ts = timeStampConverter(ts)
    this.value = addCelsius(value)
  }
}

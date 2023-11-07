const { Model, DataTypes } = require('sequelize')
//const {timeStampConverter, addCelsius} = require('../../utils')

module.exports = class Temperature extends Model {
  static init(sequelize) {
    super.init({
      ts: DataTypes.STRING,
      value: DataTypes.STRING,
    }, 
    {
      sequelize,
    })
    return this
  }
  // constructor(ts, value) {
  //   this.ts = timeStampConverter(ts)
  //   this.value = addCelsius(value)
  // }
}



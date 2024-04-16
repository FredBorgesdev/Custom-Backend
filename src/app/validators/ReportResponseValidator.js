const Yup = require('yup')
const {HandleValidation} = require('../utils/HandleErrors')


module.exports = async (data) => {
  try {
    if (Object.keys(data).length === 0) {
      return {valid: false, errors: {_global: 'O objeto está vazio'}}
    }

    const schemaReportResponse = Yup.object().shape({
      sensorArray: Yup.array().min(1, 'O array do sensor está vazio'),
    })

    await schemaReportResponse.validate(data, {
      abortEarly: false,
    })
    return {valid: true, errors: []}
  } catch (err) {
    HandleValidation(err)
  }
}

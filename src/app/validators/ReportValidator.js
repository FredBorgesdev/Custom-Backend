const Yup = require('yup')
const {HandleValidation} = require('../utils/HandleErrors')

module.exports = async (req, res, next) => {
  try {
    const schemaReport = Yup.object().shape({
      id: Yup.string().required('O Campo \'id\' é obrigatorio'),
      startTs: Yup.string().required('O Campo \'startTs\' é obrigatorio'),
      endTs: Yup.string().required('O Campo \'endTs\' é obrigatorio'),
      sensor: Yup.string().required('O Campo \'sensor\' é obrigatorio'),
    })

    await schemaReport.validate(req.body, {
      abortEarly: false,
    })
    return next()
  } catch (err) {
    HandleValidation(err)
  }
}

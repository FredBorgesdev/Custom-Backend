const Yup = require('yup')
const {ValidationError} = require('../middleware/CustomErrors')


module.exports = async (req, res, next) => {
  try {
    const schemaReport = Yup.object().shape({
      id: Yup.string().required('O Campo \'id\' é obrigatorio'),
      startTs: Yup.string().required('O Campo \'startTs\' é obrigatorio'),
      endTs: Yup.string().required('O Campo \'endTs\' é obrigatorio'),
      sensor: Yup.string().required('O Campo \'sensor\' é obrigatorio'),
      customer: Yup.string(),
      field: Yup.string(),
      crmv: Yup.string(),
      supervisor: Yup.string(),
      email: Yup.string().email(),
    })

    await schemaReport.validate(req.body, {
      abortEarly: false,
    })
    return next()
  } catch (err) {
    const errorMessages = {}

    if (err.inner && err.inner.length > 0) {
      err.inner.forEach((error) => {
        errorMessages[error.path] = error.errors.join(' ')
      })
    }

    return new ValidationError(errorMessages)
  }
}

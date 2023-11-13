const yup = require('yup')
const {ValidationError} = require('../middleware/CustomErrors')

module.exports = async (req, res, next) => {
  try {
    const payload = req.body

    const messageSchema = yup.object().shape({
      dataType: yup.string().required(),
      value: yup.string().required(),
      unit: yup.string().optional(),
    })

    const schema = yup.object().shape({
      device: yup.string().required(),
      payloadData: yup.array().of(messageSchema).min(1).required(),
    })

    // Validate the request body using the schema
    await schema.validate(payload, {abortEarly: false})

    // If validation passes, call the next middleware
    next()
  } catch (err) {
    const errorMessages = {}
    if (err.inner && err.inner.length > 0) {
      err.inner.forEach((error) => {
        errorMessages[error.path] = error.errors.join(' ')
      })
    }
    throw new ValidationError(errorMessages)
  }
}

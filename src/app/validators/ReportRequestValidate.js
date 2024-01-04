const Yup = require('yup')
const {ValidationError} = require('../middleware/CustomErrors')

const isBase64 = (value) => {
  if (!value || value.trim() === '') {
    return true
  }

  const regex = /^data:image\/[a-zA-Z+]+;base64,/

  return regex.test(value)
}

const isFileSizeValid = (value) => {
  if (!value || value.trim() === '') {
    return true
  }

  const base64String = value.replace(/^data:image\/[a-zA-Z+]+;base64,/, '')
  const fileSizeInBytes = (base64String.length * 3) / 4 - 2

  const maxSizeInBytes = 10 * 1024 * 1024 // 10MB

  return fileSizeInBytes < maxSizeInBytes
}

module.exports = async (req, res, next) => {
  try {
    const schemaReport = Yup.object().shape({
      id: Yup.string().required('O Campo \'id\' é obrigatorio'),
      startTs: Yup.string().required('O Campo \'startTs\' é obrigatorio'),
      endTs: Yup.string().required('O Campo \'endTs\' é obrigatorio'),
      sensor: Yup.string().required('O Campo \'sensor\' é obrigatorio'),
      customer: Yup.string().notRequired(),
      field: Yup.string().notRequired(),
      crmv: Yup.string().notRequired(),
      supervisor: Yup.string().notRequired(),
      email: Yup.string().email().notRequired(),
      image: Yup.string()
          .test('is-base64', 'A imagem deve estar em formato base64', isBase64)
          .test(
              'is-file-size-valid',
              'O tamanho da imagem deve ser menor que 10MB',
              isFileSizeValid,
          )
          .notRequired(),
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

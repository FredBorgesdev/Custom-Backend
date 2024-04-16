const Yup = require('yup')
const {HandleValidation} = require('../utils/HandleErrors')

module.exports = async (req, res, next) => {
  try {
    const input = Yup.object().shape({
      key: Yup.string().required('key não pode estar vazio'),
      value: Yup.mixed().required('cannot be empty'),
      suffix: Yup.string(),
    })
    const schema = Yup.object().shape({
      id: Yup.string().required('O Campo \'id\' é obrigatorio'),
      payload: Yup.array().of(input).min(1).required(),

    })
    await schema.validate(req.body, {
      abortEarly: false,
    })
    return next()
  } catch (err) {
    HandleValidation(err)
  }
}

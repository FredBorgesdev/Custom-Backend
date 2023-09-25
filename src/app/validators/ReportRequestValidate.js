const Yup = require("yup")

module.exports = async (req, res, next) => {
  try {
    const schemaReport = Yup.object().shape({
      id: Yup.string().required("O Campo 'id' é obrigatorio"),
      startTs: Yup.string().required("O Campo 'startTs' é obrigatorio"),
      endTs: Yup.string().required("O Campo 'endTs' é obrigatorio"),
      sensor: Yup.string().required("O Campo 'sensor' é obrigatorio"),
      customer: Yup.string().notRequired(),
      field: Yup.string().notRequired(),
      crmv: Yup.string().notRequired(),
      supervisor: Yup.string().notRequired(),
      token: Yup.string().required("Token de sessão expirado")

    })

    await schemaReport.validate(req.body, {
      abortEarly: false
    })
    return next()

  } catch (err) {

    const errorMessages = {};

    if (err.inner && err.inner.length > 0) {
      err.inner.forEach((error) => {
        errorMessages[error.path] = error.errors.join(' ')
      })
    }

    return res.status(423).json({
      error: "Atributos não estão sendo enviados corretamente",
      messages: errorMessages
    })
  }
}
const Yup = require('yup')

module.exports = async (req, res, next) => {
    try {
        const schemaHook = Yup.object().shape({
            modemId: Yup.string().required('O Campo \'modemId\' é obrigatorio')
        })

        await schemaHook.validate(req.body,{
            abortEarly:false
        })
        return next()
    }
    catch(err){
        const errorMessages = {}

    if (err.inner && err.inner.length > 0) {
      err.inner.forEach((error) => {
        errorMessages[error.path] = error.errors.join(' ')
      })
    }

    return new ValidationError(errorMessages)
    }

}
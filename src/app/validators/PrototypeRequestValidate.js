const Yup = require("yup")

module.exports = async (req, res, next) => {
    try {

        const schema = Yup.object().shape({
            id: Yup.string().required("O Campo 'id' é obrigatorio"),

        })
        await schema.validate(req.body, {
            abortEarly: false
        })
        return next()
    } catch (error) {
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
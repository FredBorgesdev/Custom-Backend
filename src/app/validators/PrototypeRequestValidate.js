const Yup = require("yup")

module.exports = async (req, res, next) => {
    try {

        const input = Yup.object().shape({
            key: Yup.string().required("key não pode estar vazio"),
            value: Yup.mixed().required("cannot be empty"),
            suffix: Yup.string()
        })
        const schema = Yup.object().shape({
            id: Yup.string().required("O Campo 'id' é obrigatorio"),
            payload: Yup.array().of(input).min(1).required()

        })
        await schema.validate(req.body, {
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
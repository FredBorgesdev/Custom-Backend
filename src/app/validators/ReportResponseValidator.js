const Yup = require("yup");

module.exports = async (data) => {
    try {
        // Verifique se o objeto contém pelo menos um campo obrigatório
        if (Object.keys(data).length === 0) {
            return { valid: false, errors: { _global: "O objeto está vazio" } };
        }

        const schemaReportResponse = Yup.object().shape({
            sensorArray: Yup.array().min(1, "O array do sensor está vazio")
        });

        await schemaReportResponse.validate(data, {
            abortEarly: false
        });
        return { valid: true, errors: [] }

    } catch (err) {
        const errorMessages = {};

        if (err.inner && err.inner.length > 0) {
            err.inner.forEach((error) => {
                errorMessages[error.path] = error.errors.join(' ')
            });
        }
        return { valid: false, errors: errorMessages };
    }
};

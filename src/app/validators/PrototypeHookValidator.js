const Yup = require('yup')
const {HandleValidation} = require('../utils/HandleErrors')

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
    HandleValidation(err)
    }

}
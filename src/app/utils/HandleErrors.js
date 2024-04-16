const {ValidationError} = require('../middleware/CustomErrors')


function HandleValidation(err){
    const errorMessages = {}
    if (err.inner && err.inner.length > 0) {
      err.inner.forEach((error) => {
        errorMessages[error.path] = error.errors.join(' ')
      })
    }

    return new ValidationError(errorMessages)
}

module.exports = {
    HandleValidation
}
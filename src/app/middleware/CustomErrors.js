class BadRequestError extends Error {
    constructor(message = 'Bad Request') {
        super(message)
        this.status = 400
    }
}

class NotFoundError extends Error {
    constructor(message = 'Not Found') {
        super(message)
        this.status = 404
    }

} class ForbiddenError extends Error {
    constructor(message = 'Forbidden') {
        super(message)
        this.status = 403
    }
}

class InternalServerError extends Error {
    constructor(message = 'Internal Server Error') {
        super(message)
        this.status = 500
    }
}

class NoContentError extends Error {
    constructor(message = 'No Content') {
        super(message)
        this.status = 204
    }
}

class ValidationError extends Error {
    constructor(errors) {
        super("Unprocessable Entity")
        this.status = 422
        this.errors = errors
    }
}
class TooManyError extends Error {
    constructor(message = "To Many Requests") {
        this.status = 423
        this.message = message
    }
}

class UnidentifiedError extends Error {
    constructor(status, message) {
        this.status = status
        this.message = message
    }
}

module.exports = {
    BadRequestError,
    NotFoundError,
    InternalServerError,
    ForbiddenError,
    NoContentError,
    ValidationError,
    TooManyError,
    UnidentifiedError
}

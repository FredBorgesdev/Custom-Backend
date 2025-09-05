class BadRequestError extends Error {
  constructor(message = 'Bad Request') {
    super(message)
    this.status = 400
  }
}
class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized') {
    super(message)
    this.status = 401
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
class BadGateway extends Error {
  constructor(message = 'Bad Gateway') {
    super(message)
    this.status = 502
  }
}

class ServiceUnavalilable extends Error {
  constructor(message = 'Service Unavailable') {
    super(message)
    this.status = 503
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
    super('Unprocessable Entity')
    this.status = 422
    this.errors = errors
  }
}
class TooManyError extends Error {
  constructor(message = 'To Many Requests') {
    super(message)
    this.status = 423
    this.message = message
  }
}

class UnidentifiedError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
    this.message = message
  }
}
class ImageError extends Error {
  constructor(message = 'Image Error') {
    super(message)
    this.status = 415
    this.message = message
  }
}

function errorMiddleware(err, req, res, next) {
  const errorMappings = {
    BadRequestError: 400,
    NotFoundError: 404,
    InternalServerError: 500,
    ForbiddenError: 403,
    NoContentError: 204,
    ValidationError: 422,
    TooManyError: 423,
    ImageError: 415,
    BadGateway: 502,
    ServiceUnavalilable: 503,
    UnauthorizedError: 401
  }
  const errorType = err.constructor.name

  if (errorMappings[errorType]) {
    const status = errorMappings[errorType]
    res.status(status).json({error: err.message})
  } else {
    res.status(err.status).json({error: err.message})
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
  UnidentifiedError,
  errorMiddleware,
  ServiceUnavalilable,
  BadGateway,  
  UnauthorizedError,
  ImageError
}

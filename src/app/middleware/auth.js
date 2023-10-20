const jwt = require('jsonwebtoken')
const { PRIVATE_KEY } = require('../../config/configs')
const { promisify } = require('util')
const { BASE_API } = require('../../urls')
const { errorMessages } = require('../../res/strings');


const publicEndpoints = [BASE_API]
module.exports = async (req, res, next) => {

    if (publicEndpoints.includes(req.path)) return next()

    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
          message: errorMessages.authenticationError,
          error: "Token not provided",
        });
    }
    const [, token] = authHeader.split(' ')

    try {
        const decoded = await promisify(jwt.verify)(token, Buffer.from(PRIVATE_KEY, "base64").toString('utf-8'))
        return next()
    } catch (err) {
        return res.status(401).json({ 
          message: errorMessages.authenticationError,
          error: 'Token invalid' 
        })
    }

}

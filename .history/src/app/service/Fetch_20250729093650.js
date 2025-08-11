const fetch = require('node-fetch')

module.exports = async function(url, token, options = {}, method = 'GET') {
  const headers = {
    ...options.headers,
    const jwt = require('jsonwebtoken')
const {PRIVATE_KEY} = require('../../config/configs')
const {promisify} = require('util')
const {BASE_API,PROTOTYPE_HOOK: PROTOTYPE_HOOK} = require('../../urls')

const publicEndpoints = [BASE_API,PROTOTYPE_HOOK]

module.exports = async (req, res, next) => {
  if (publicEndpoints.includes(req.path)) return next()

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({error: 'Token not provided'})
  }
  const [, token] = authHeader.split(' ')

  try {
    await promisify(jwt.verify)(token, Buffer.from(PRIVATE_KEY,
        'base64').toString('utf-8'))
    return next()
  } catch (err) {
    return res.status(401).json({error: 'Invalid Token'})
  }
}
    const jwt = require('jsonwebtoken')
const {PRIVATE_KEY} = require('../../config/configs')
const {promisify} = require('util')
const {BASE_API,PROTOTYPE_HOOK: PROTOTYPE_HOOK} = require('../../urls')

const publicEndpoints = [BASE_API,PROTOTYPE_HOOK]

module.exports = async (req, res, next) => {
  if (publicEndpoints.includes(req.path)) return next()

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({error: 'Token not provided'})
  }
  const [, token] = authHeader.split(' ')

  try {
    await promisify(jwt.verify)(token, Buffer.from(PRIVATE_KEY,
        'base64').toString('utf-8'))
    return next()
  } catch (err) {
    return res.status(401).json({error: 'Invalid Token'})
  }
}
const jwt = require('jsonwebtoken')
const {PRIVATE_KEY} = require('../../config/configs')
const {promisify} = require('util')
const {BASE_API,PROTOTYPE_HOOK: PROTOTYPE_HOOK} = require('../../urls')

const publicEndpoints = [BASE_API,PROTOTYPE_HOOK]

module.exports = async (req, res, next) => {
  if (publicEndpoints.includes(req.path)) return next()

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({error: 'Token not provided'})
  }
  const [, token] = authHeader.split(' ')

  try {
    await promisify(jwt.verify)(token, Buffer.from(PRIVATE_KEY,
        'base64').toString('utf-8'))
    return next()
  } catch (err) {
    return res.status(401).json({error: 'Invalid Token'})
  }
}
Authorization: `Bearer ${token}`,

  }

  const fetchOptions = {
    ...options,
    headers,
    method: method,
  }
  console.log('Fetch chamado com headers:', headers);


  const response = await fetch(url, fetchOptions)
  return response
}

const jwt = require('jsonwebtoken')
const { PRIVATE_KEY } = require('./configs')

function verifyAccessToken(accessToken) {
  try {
    const decoded = jwt.verify(accessToken, Buffer.from(PRIVATE_KEY,"base64").toString('utf-8'))
    console.log(decoded)
    return decoded;
  } catch (error) {
    return null; 
  }
}

module.exports = {
  verifyAccessToken,
}
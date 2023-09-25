const jwt = require('jsonwebtoken')

function verifyAccessToken(accessToken, privateKey) {
    try {
      const decoded = jwt.verify(accessToken, privateKey);
      return decoded;
    } catch (error) {
      return null; // Retorna null se o token for inválido ou expirado
    }
  }

  module.exports = {
    verifyAccessToken,
  }
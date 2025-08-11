const jwt = require('jsonwebtoken')
const {PRIVATE_KEY} = require('../../config/configs')
const {promisify} = require('util')
const {BASE_API, PROTOTYPE_HOOK} = require('../../urls')

const publicEndpoints = [BASE_API, PROTOTYPE_HOOK]

module.exports = async (req, res, next) => {
  if (publicEndpoints.includes(req.path)) return next()

  const authHeader = req.headers.authorization

  console.log("📢 Auth Middleware ativo!");
  console.log("🔐 Header Authorization:", authHeader);

  if (!authHeader) {
    console.log("❌ Token não fornecido");
    return res.status(401).json({error: 'Token not provided'})
  }

  const [, token] = authHeader.split(' ')
  console.log("🧩 Token extraído:", token);

  try {
    const decoded = await promisify(jwt.verify)(
      token,
      Buffer.from(PRIVATE_KEY, 'base64').toString('utf-8')
    )

    console.log("✅ Token válido. Decoded payload:", decoded);

    return next()
  } catch (err) {
    console.log("❌ Token inválido:", err.message);
    return res.status(401).json({error: 'Invalid Token'})
  }
}

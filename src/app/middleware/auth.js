const jwt = require("jsonwebtoken");
const config = require("../../config/auth.js");
const strings = require("../../res/strings.js");
const configs = require("../../config/configs.js");

module.exports = async (req, res, next) => {
  // Gets the whole request body
  const payload = req.body;

  // Stores the token variable contained in the request body
  const token = payload.token;

  // Server-side PRIVATE_KEY constant (no further decoding needed)
  const privateKey = configs.PRIVATE_KEY;

  // Checks the validity of the token with the HMAC algorithm (HS256)
  jwt.verify(token, privateKey, { algorithms: ["HS256"] }, (err, decoded) => {
    if (err) {
      console.log(err);
      return res.status(401).send(strings.errorMessages.authenticationError);
    } else {
      next();
    }
  });
};

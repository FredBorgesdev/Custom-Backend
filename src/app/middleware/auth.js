const jwt = require("jsonwebtoken");
const strings = require("../../res/strings.js");
const configs = require("../../config/configs.js");

module.exports = async (req, res, next) => {
  // Gets the whole request body
  const payload = req.body;

  // Stores the token variable contained in the request body
  const token = payload.token;

  // Server-side PRIVATE_KEY constant (decode if needed)
  const privateKey = Buffer.from(configs.PRIVATE_KEY, "base64").toString(
    "utf-8"
  );

  // Checks the validity of the token
  jwt.verify(token, privateKey, (err, decoded) => {
    if (err) {
      return res.status(401).send(strings.errorMessages.authenticationError);
    } else {
      next();
    }
  });
};

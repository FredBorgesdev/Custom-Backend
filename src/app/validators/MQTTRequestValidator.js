const { errorMessages } = require("../../res/strings");
const yup = require("yup");

module.exports = async (req, res, next) => {
  try {
    const payload = req.body;

    const messageSchema = yup.object().shape({
      inputType: yup.string().required(),
      inputData: yup.string().required(),
    });

    const schema = yup.object().shape({
      token: yup.string().required(),
      device: yup.string().required(),
      payloadData: yup.array().of(messageSchema).min(1).required(),
    });

    // Validate the request body using the schema
    await schema.validate(payload, { abortEarly: false });

    // If validation passes, call the next middleware
    next();
  } catch (err) {
    return res.status(400).json({
      error: errorMessages.mqttDataInputError,
      message: err.message
    });
  }
};

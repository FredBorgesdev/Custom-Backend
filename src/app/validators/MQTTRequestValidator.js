const strings = require("../../res/strings");
const yup = require("yup");

// Define a schema for the message object
const messageSchema = yup.object().shape({
  inputType: yup.string().required(),
  inputData: yup.string().required(),
});

// Define a schema for the entire request body
const payloadSchema = yup.object().shape({
  device: yup.string().required(),
  payloadData: yup
    .array()
    .of(
      yup.object().when("device", {
        is: (device) => !!device,
        then: messageSchema,
        otherwise: yup.string().strip(),
      })
    )
    .min(1)
    .required(),
});

module.exports = async (req, res, next) => {
  try {
    const payload = req.body;

    // Validate the request body using the schema
    await payloadSchema.validate(payload, { abortEarly: false });

    // If validation passes, call the next middleware
    next();
  } catch (error) {
    // If validation fails, send a 400 response with error messages
    const validationErrors = error.inner.map((err) => err.message);
    res.status(400).send(validationErrors);
  }
};

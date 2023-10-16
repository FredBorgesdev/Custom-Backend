const strings = require("../../res/strings");
const yup = require("yup");

// Define a schema for the message object
const messageSchema = yup.object().shape({
  inputType: yup.string().required(),
  inputData: yup.string().required(),
});

// Define a schema for the payloadData array
const payloadDataSchema = yup
  .array()
  .of(
    yup.lazy((value) => {
      if (value.device) {
        return messageSchema;
      } else {
        throw new yup.ValidationError(
          strings.errorMessages.mqttDeviceError,
          value,
          "payloadData"
        );
      }
    })
  )
  .min(1);


// Define a schema for the entire request body
const payloadSchema = yup.object().shape({
  device: yup.string().required(),
  payloadData: payloadDataSchema,
});

module.exports = async (req, res, next) => {
  try {
    const payload = req.body;

    // Validate the request body using the schema
    await payloadSchema.validate(payload, { abortEarly: false });

    // If validation passes, call the next middleware
    next();
  } catch (error) {
    res.status(400).send(strings.errorMessages.mqttDataInputError);
  }
};

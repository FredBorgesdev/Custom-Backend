module.exports = async (req, res, next) => {
  try {
    const payload = req.body;
    const device = payload.device;
    // Aux variable will hold the status of every parameter (true or false)
    const aux = []; 

    function isUndefinedOrEmpty(value) {
      return value === undefined || value === "";
    }

    if (!isUndefinedOrEmpty(device)) {
      const data = payload.payloadData;
      if (!isUndefinedOrEmpty(data)) {
        for (let message of data) {
          if (
            !isUndefinedOrEmpty(message.inputType) &&
            !isUndefinedOrEmpty(message.inputData)
          ) {
            aux.push(true); 
          } else {
            aux.push(false); 
          }
        }
      } else {
        aux.push(false); 
      }
    } else {
      aux.push(false);
    }

    if (aux.includes(false)) {
      res.status(400).send("Erro: dados não estão corretamente definidos!");
    } else {
      next();
    }
  } catch (error) {
    res.status(400).send("Erro: dados não estão corretamente definidos!");
  }
};

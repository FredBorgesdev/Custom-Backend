function logger(req, res, next) {
  req.on('error', (err) => {
    console.error(`[ERROR] ${new Date()}: ${req.method} ${req.path} - ${err.message}`);
  })

  req.on('warn', (message) => {
    console.warn(`[WARN] ${new Date()}: ${req.method} ${req.path} - ${message}`);
  })  

  next() // Continue com a execução dos próximos middlewares
}
module.exports = logger

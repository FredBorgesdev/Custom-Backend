module.exports = function(req, res, next) {
  req.on('error', (err) => {
    console.error(`[ERROR] ${new Date()}:
     ${req.method} ${req.path} - ${err.message}`)
  })

  req.on('warn', (message) => {
    console.warn(`[WARN] ${new Date()}: ${req.method} ${req.path} - ${message}`)
  })

  res.on('finish', () => {
    const status = res.statusCode

    if (status < 200 || status >= 300) {
      console.error(`[ERROR] ${new Date()}:
       ${req.method} ${req.path} - Status: ${status}`)
    }
  })
  next()
}

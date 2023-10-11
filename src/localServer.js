const app = require("./app.js")
const https = require("https")
const { BASE_PORT, BASE_URL } = require("./urls")
const fs = require('fs')


app.listen(BASE_PORT,()=>{
  console.log("running on:", BASE_PORT)
})

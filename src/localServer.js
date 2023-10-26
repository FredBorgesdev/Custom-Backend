const app = require('./app.js')
const {BASE_PORT} = require('./urls')


app.listen(BASE_PORT, ()=>{
  console.log('running on:', BASE_PORT)
})


class PrototypeController {

    async getData(req,res) {

      res.sendStatus(200)
      return Promise.resolve('data')
    }
    
    async postData(req,res) {
      return Promise.resolve(data + 'more data')
    }
    
    async getAll() {
      const data = await getData()
      const moreData = await getMoreData(data)
      return `All the data: ${data}, ${moreData}`
    }
    
}

module.exports = new PrototypeController()
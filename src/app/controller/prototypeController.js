
class PrototypeController {

    async getData(req,res) {
      return Promise.resolve('data');
    }
    
    async getMoreData(data) {
      return Promise.resolve(data + 'more data');
    }
    
    async getAll() {
      const data = await getData();
      const moreData = await getMoreData(data);
      return `All the data: ${data}, ${moreData}`;
    }
    
}

module.exports = new PrototypeController()
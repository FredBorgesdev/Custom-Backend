
class HookController{
    async publish(req,res){
        console.log(req.body)
    }
}

module.exports = new HookController()
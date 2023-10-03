class AuthModel{
    constructor(accessToken,refreshToken,logged){
        this.accessToken = accessToken
        this.refreshToken = refreshToken
        this.logged = logged
    }
}
module.exports = new AuthModel()

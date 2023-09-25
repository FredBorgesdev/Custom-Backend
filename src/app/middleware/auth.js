const fetch = require('node-fetch')
const { LOGIN_TB, REFRESH_TB } = require('../../urls')
const session = require("../models/AuthModel")
const { user, pwd, PRIVATE_KEY } = require("../../config/configs")
const { verifyAccessToken } = require("../../config/auth")

const refreshTokenInterval = 60 *60 *3 * 1000
const TokenInterval = 60 * 60 * 24 * 7 * 1000 // 7 days in mili

async function doLoginTB(user, pwd) {
    try {
        const response = await fetch(LOGIN_TB, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 'username': user, 'password': pwd }),
        })
        if (response.ok) {
            const data = await response.json()
            session.accessToken = data.token
            session.refreshToken = data.refreshToken

            if(verifyAccessToken(data.token, PRIVATE_KEY))
                next()
        } else {
            console.error('Erro no login: ', response.status, response.statusText)
        }

    } catch (error) {
        console.error('Erro ao realizar o login:', error.message)
    }
}

async function doRefreshToken() {
    try {
        const response = await fetch(REFRESH_TB, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.session.accessToken}`,
            },
            body: JSON.stringify({ refreshToken: this.session.refreshToken }),
        })

        if (response.ok) {
            const data = await response.json()
            session.accessToken = data.accessToken
            console.log(data)
        } else {
            console.error('Erro ao obter novo token de acesso: ', response.status, response.statusText)
        }
    } catch (error) {
        console.error('Erro ao obter novo token de acesso:', error.message)
    }
}

function setupTokenMiddleware() {
    return async (req, res, next) => {
        if (!session.logged) {
            await doLoginTB(user, pwd)
            session.logged = true
            console.log("aqui")
        }
        if (!session.accessToken) {
            await doRefreshToken()
        }
        // Adicione o token aos cabeçalhos (headers) de todas as requisições
        req.headers['X-Authorization'] = `Bearer ${session.accessToken}`


        if (verifyAccessToken(session.accessToken, PRIVATE_KEY)){
            console.log("Aqui")
        }
        next()
    }
}

function getAccessToken() {
    return session.accessToken
}
setInterval(doRefreshToken, refreshTokenInterval)

module.exports = {
    setupTokenMiddleware,
    doRefreshToken,
    getAccessToken
}

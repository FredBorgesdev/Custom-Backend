const fetch = require('node-fetch')
const { LOGIN_TB, REFRESH_TB } = require('../../urls')
const { currenteTime } = require("../../utils")
const session = require("../models/AuthModel")

const refreshTokenInterval = 60 * 60 * 2 * 1000

async function loginTB(user, pwd) {
    clearSession()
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

        } else {
            console.error('Erro no login: ', response.status, response.statusText)
        }

    } catch (error) {
        console.error('Erro ao realizar o login:', error.message)
    }
}
async function clearSession() {
    session.accessToken = ""
    session.refreshToken = ""
    session.logged = false
}
async function doRefreshToken() {
    try {
        const response = await fetch(REFRESH_TB, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${session.refreshToken}`,
            },
            body: JSON.stringify({ refreshToken: session.refreshToken }),
        })

        if (response.ok) {
            const data = await response.json()
            session.accessToken = data.accessToken
            console.log(data)
            req.headers['Authorization'] = `Bearer ${session.accessToken}`
        } else {
            console.error(response)

            console.error(currenteTime() + 'Erro ao obter novo token de acesso: ', response.status, response.statusText)
        }
    } catch (error) {
        console.error('Erro ao obter novo token de acesso:', error.message)
    }
}

function setupTokenMiddleware() {
    return async (req, res, next) => {
        if (!session.logged) {
            const user = "tenant@iotew.com.br"
            const pwd = "Iotew@2021"
            await loginTB(user, pwd)
            session.logged = true
        }
        if (!session.accessToken) {
            await doRefreshToken()
        }

        // Adicione o token aos cabeçalhos (headers) de todas as requisições
        req.headers['Authorization'] = `Bearer ${session.accessToken}`

        //TODO:
        // Verifique se o token de acesso é válido aqui (implementação)
        // Se for válido, chame next()
        // Caso contrário, faça o refresh e, em seguida, chame next()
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

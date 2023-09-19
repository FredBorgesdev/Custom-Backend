const fetch = require('node-fetch');
const url = require('../../urls');

let accessToken = '' 
let refreshToken = ''
let logged = false
const refreshTokenInterval = 60 * 60 * 1000 *2; // 1 hora em milissegundos

async function loginTB(user, pwd) {
    try {
        const response = await fetch(url.LOGIN_TB, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 'username': user, 'password': pwd }),
        });
        if (response.ok) {
            const data = await response.json();
            accessToken = data.token;
            refreshToken = data.refreshToken
        } else {
            console.error('Erro no login: ', response.status, response.statusText);
        }

    } catch (error) {
        console.error('Erro ao realizar o login:', error.message);
    }
}
async function doRefreshToken() {
    try {
        const response = await fetch(`${url.BASE_TB_URL}/auth/token`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ refreshToken: refreshToken }),
        });
        
        if (response.ok) {
            const data = await response.json();
            accessToken = data.accessToken;
            req.headers['Authorization'] = `Bearer ${accessToken}`;
            setInterval(doRefreshToken, refreshTokenInterval);
        } else {
            console.error('Erro ao obter novo token de acesso: ', response.status, response.statusText);
        }
    } catch (error) {
        console.error('Erro ao obter novo token de acesso:', error.message);
    }
}

function setupTokenMiddleware() {
    return async (req, res, next) => {
        if (!logged) {
            const user = "tenant@iotew.com.br"
            const pwd = "Iotew@2021"
             await loginTB(user, pwd)
             logged = true
        }
        if (!accessToken) {
            await doRefreshToken();
        }

        // Adicione o token aos cabeçalhos (headers) de todas as requisições
        req.headers['Authorization'] = `Bearer ${accessToken}`;

        //TODO:
        // Verifique se o token de acesso é válido aqui (implementação)
        // Se for válido, chame next()
        // Caso contrário, faça o refresh e, em seguida, chame next()
        next();
    };
}
function getAccessToken() {
    return accessToken;
  }
setInterval(doRefreshToken, refreshTokenInterval);

module.exports = {
    setupTokenMiddleware,
    doRefreshToken,
    getAccessToken
};

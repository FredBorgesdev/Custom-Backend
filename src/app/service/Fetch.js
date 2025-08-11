const fetch = require('node-fetch')

module.exports = async function(url, token, options = {}, method = 'GET') {
  const headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
  };

  const fetchOptions = {
    ...options,
    headers,
    method: method,
  };
  console.log('Fetch chamado com headers:', headers);


  const response = await fetch(url, fetchOptions)
  return response
};

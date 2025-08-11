const fetch = require('node-fetch')

module.exports = async function(url, token, options = {}, method = 'GET') {
  const headers = {
    ...options.headers,
    Authorization: `Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJmcmVkc29uLmZpbGhvQGlvdGV3LmNvbS5iciIsInVzZXJJZCI6ImQzODkwNjMwLWIxNzQtMTFlZi1iZjRkLTJiMDFiM2RjMzAzOSIsInNjb3BlcyI6WyJURU5BTlRfQURNSU4iXSwic2Vzc2lvbklkIjoiNzBkYjMyYzktOTk3Yi00YTA5LWIzM2QtODlkZjBmNTRhZDA4IiwiaXNzIjoidGhpbmdzYm9hcmQuaW8iLCJpYXQiOjE3NTM3OTE3NzUsImV4cCI6MTc1MzgwMDc3NSwiZW5hYmxlZCI6dHJ1ZSwiaXNQdWJsaWMiOmZhbHNlLCJ0ZW5hbnRJZCI6ImJmYzc2YzQwLTczZTctMTFlYy1hMDQ3LTY1OTM2ODliMDQ5NCIsImN1c3RvbWVySWQiOiIxMzgxNDAwMC0xZGQyLTExYjItODA4MC04MDgwODA4MDgwODAifQ.rVPU7tits0ny_2fOqfnLIdgQ3nIjcVLkkGIkVnrQXK9gmtega80FoCh-oTBHBaifMwsRXS3C0wmXcbLY5JJXjQ`,
  }

  const fetchOptions = {
    ...options,
    headers,
    method: method,
  }
  console.log('Fetch chamado com headers:', headers);


  const response = await fetch(url, fetchOptions)
  return response
}

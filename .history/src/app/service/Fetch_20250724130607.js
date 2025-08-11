const fetch = require('node-fetch')

module.exports = async function(url, token, options = {}, method = 'GET') {
  const headers = {
    ...options.headers,
    Authorization: `Bearer Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJmcmVkc29uLmZpbGhvQGlvdGV3LmNvbS5iciIsInVzZXJJZCI6ImQzODkwNjMwLWIxNzQtMTFlZi1iZjRkLTJiMDFiM2RjMzAzOSIsInNjb3BlcyI6WyJURU5BTlRfQURNSU4iXSwic2Vzc2lvbklkIjoiOTQ5ZTllYzYtNWVmMy00ODgzLTgzYzItZjdjY2JkZGU0MmI4IiwiaXNzIjoidGhpbmdzYm9hcmQuaW8iLCJpYXQiOjE3NTMzNzA2MjUsImV4cCI6MTc1MzM3OTYyNSwiZW5hYmxlZCI6dHJ1ZSwiaXNQdWJsaWMiOmZhbHNlLCJ0ZW5hbnRJZCI6ImJmYzc2YzQwLTczZTctMTFlYy1hMDQ3LTY1OTM2ODliMDQ5NCIsImN1c3RvbWVySWQiOiIxMzgxNDAwMC0xZGQyLTExYjItODA4MC04MDgwODA4MDgwODAifQ.2BfvZStxMy07ZWDH7bExZKVQWLvI9MUGnJUjpGfKEMq82t0ZqQQ4ExG8RmWu8QG9V9s8CP-6mH8ud8n8wwCZSw`,
  }

  const fetchOptions = {
    ...options,
    headers,
    method: method,
  }

  const response = await fetch(url, fetchOptions)
  return response
}

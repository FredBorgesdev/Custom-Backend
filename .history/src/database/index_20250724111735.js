const {Client} = require('cassandra-driver')
const {Sequelize, QueryTypes} = require('sequelize')
const Temperature = require('../app/models/Temperature')

const client = new Client({
  contactPoints: ['127.0.0.1'],
  localDataCenter: 'datacenter1',
  keyspace: 'thingsboard',
})
const models = [
  // Temperature,
]
class Database {
  constructor() {
    this.init()
  }
  init() {
    connectPostgress()
    // connectCassandra()
  }
}
function connectPostgress() {
  // Altere os dados abaixo para os do seu servidor do ThingsBoard
  this.postgres = new Sequelize('postgres://postgres:next.iotew.com.br@next.iotew.com.br:5432/thingsboard', {
    dialect: 'postgres',
    define: {
      timestamps: true,
    },
  })

  models
      .map((model) => model.init(this.postgres))
      .map((model) => model.associate &&
      model.associate(this.postgres.models))

  this.postgres
      .authenticate()
      .then(() => {
        console.log('Conexão com o PostgreSQL estabelecida')
        this.postgres
            .query('SELECT * FROM information_schema.tables', {
              type: QueryTypes.SELECT,
            })
            .then((tables) => {
              // console.log('Tabelas no PostgreSQL:')
              tables.forEach((table) => {
                // console.log('Tabela:', table.table_name)
              })
            })
            .catch((error) => {
              // console.error('Erro ao listar as tabelas no PostgreSQL:', error)
            })
      })
      .catch((err) => {
      // console.error('Erro ao conectar com o PostgreSQL\n', err.message);
      })
}
function connectCassandra() {
  this.cassandra = new Client({
    contactPoints: ['127.0.0.1'],
    localDataCenter: 'datacenter1',
    keyspace: 'thingsboard',
  }).connect()
      .then(() => {
        console.log('Conexão com o Cassandra estabelecida')
      })
      .catch((err) => {
      // console.error('Erro ao conectar com o Cassandra\n', err.innerErrors)
      })
}
module.exports = new Database()

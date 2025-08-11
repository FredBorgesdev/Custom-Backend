// const {Client} = require('cassandra-driver') // **COMENTE ou REMOVA**
// const {Sequelize, QueryTypes} = require('sequelize') // **COMENTE ou REMOVA**
// const Temperature = require('../app/models/Temperature') // **COMENTE ou REMOVA**

// const client = new Client({ // **COMENTE ou REMOVA**
//   contactPoints: ['127.0.0.1'],
//   localDataCenter: 'datacenter1',
//   keyspace: 'thingsboard',
// })
// const models = [ // **COMENTE ou REMOVA**
//   // Temperature,
// ]

class Database {
  constructor() {
    this.init()
  }
  init() {
    console.log('Ambiente local: Ignorando conexões diretas ao PostgreSQL e Cassandra.');
    // connectPostgress() // **COMENTE ou REMOVA**
    // connectCassandra() // **COMENTE ou REMOVA**
  }
}

// **COMENTE ou REMOVA TODAS ESTAS FUNÇÕES** se não forem usadas pela sua API localmente
/*
function connectPostgress() {
  this.postgres = new Sequelize('postgres://postgres:postgres@127.0.0.1:5432/', {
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
      })
      .catch((err) => {
      console.error('Erro ao conectar com o PostgreSQL (esperado no ambiente local sem DB configurado):', err.message);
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
      console.error('Erro ao conectar com o Cassandra (esperado no ambiente local sem DB configurado):', err.innerErrors);
      })
}
*/

module.exports = new Database()
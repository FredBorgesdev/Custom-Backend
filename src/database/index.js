const { Client } = require('cassandra-driver')
const { Sequelize } = require('sequelize')
const { Temperature } = require('../app/models/Temperature')

const models = [
  Temperature,
]
class Database {
  constructor() {
    this.init()
  }
  init() {
    this.postgres = new Sequelize('postgres://postgres:admin@127.0.0.1:5432/', {
      host: 'localhost',
      dialect: 'postgres',
    })

    this.postgres
      .then(() => {
        console.log('Conexão com o PostgreSQL estabelecida')
      })
      .catch((err) => {
        console.error('Erro ao conectar com o PostgreSQL', err)
      })

    models
      .map((model) => model.init(this.postgres))
      .map((model) => model.associate &&
        model.associate(this.postgres.models))

    this.cassandra = new Client({
      contactPoints: ['127.0.0.1'],
      localDataCenter: 'datacenter1',
      keyspace: 'thingsboard',
    }).connect()
      .then(() => {
        console.log('Conexão com o Cassandra estabelecida')
      })
      .catch((err) => {
        console.error('Erro ao conectar com o Cassandra', err)
      })

    console.log(client.keyspace['thingsboard'])
  }
}
// async function listarTabelas(keyspaceName) {
//   const query = `SELECT table_name FROM system_schema.tables WHERE keyspace_name = ?`
//   const result = await client.execute(query, [keyspaceName])
//   return result.rows.map((row) => row.table_name)
// }

// async function listarColunasTabela(keyspaceName, tableName) {
//   const query = `SELECT column_name, type FROM system_schema.columns WHERE keyspace_name = ? AND table_name = ?`
//   const result = await client.execute(query, [keyspaceName, tableName])
//   return result.rows.map((row) => ({ column_name: row.column_name, type: row.type }))
// }
// async function getData(keyspaceName, tableName) {
//   const query = `SELECT entity_id, key,ts,partition,str_v FROM ts_kv_cf`
//   const result = await client.execute(query)
//   return result.rows
// }

module.exports = new Database()

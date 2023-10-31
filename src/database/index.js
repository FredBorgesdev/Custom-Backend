const { Client } = require('cassandra-driver')
const { Temperature } = require('../app/models/Temperature')

const client = new Client({
    contactPoints: ['127.0.0.1'],
    localDataCenter: 'datacenter1',
    keyspace: "thingsboard",
})
const models = [
    Temperature
]
class Database {
    constructor() {
        this.init()
    }
    init() {
        client.connect()
            .then(async () => {
                console.log('Conexão com o Cassandra estabelecida')
                var tables = await listarTabelas('thingsboard')
                console.log(tables)

                for (const table of tables) {
                    const columns = await listarColunasTabela('thingsboard', table);
                    console.log(`Colunas da tabela ${table}:`);
                    console.log(columns);
                }
                const teste = await getData('thingsboard','ts_kv_partitions_cf')
                console.log(teste)
            })
            .catch((err) => {
                console.error('Erro ao conectar com o Cassandra', err)
            })

        console.log(client.keyspace['thingsboard'])
    }

}
async function listarTabelas(keyspaceName) {
    const query = `SELECT table_name FROM system_schema.tables WHERE keyspace_name = ?`;
    const result = await client.execute(query, [keyspaceName]);
    return result.rows.map(row => row.table_name);
}

async function listarColunasTabela(keyspaceName, tableName) {
    const query = `SELECT column_name, type FROM system_schema.columns WHERE keyspace_name = ? AND table_name = ?`;
    const result = await client.execute(query, [keyspaceName, tableName]);
    return result.rows.map(row => ({ column_name: row.column_name, type: row.type }));
}
async function getData(keyspaceName, tableName){
    const query = `SELECT entity_id, key,ts,partition,str_v FROM ts_kv_cf`
    const result = await client.execute(query);
    return result.rows

}

module.exports = new Database()

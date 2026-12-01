
const mysql = require('mysql2/promise');

const conexao = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'senha123',
    database: 'usos_ia',
    waitForConnections: true,
    connectionLimit: 5
});

module.exports = {
    query: async (sql, valores) => {
        const [resultado] = await conexao.query(sql, valores);
        return resultado;
    }
};

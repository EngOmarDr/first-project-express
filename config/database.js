const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    options: {
        encrypt: false,
        trustServerCertificate: true,
        // enableArithAbort: true
    },
    // port: parseInt(process.env.DB_PORT, 10),
    // pool: {
    //     max: 10,
    //     min: 0,
    //     idleTimeoutMillis: 30000
    // }
};

let poolPromise;

const getConnection = async () => {
    if (!poolPromise) {
        poolPromise = new sql.ConnectionPool(dbConfig)
            .connect()
            .then(pool => {
                console.log('Connected to SQL Server successfully');
                return pool;
            })
            .catch(err => {
                console.error('Database connection failed:', err);
                throw err;
            });
    }
    return poolPromise;
};

const closeConnection = async () => {
    if (poolPromise) {
        try {
            const pool = await poolPromise;
            await pool.close();
            poolPromise = null;
            console.log('Database connection closed');
        } catch (err) {
            console.error('Error closing connection:', err);
        }
    }
};

module.exports = {
    getConnection,
    closeConnection,
};
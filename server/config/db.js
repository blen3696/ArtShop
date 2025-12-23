const mysql = require('mysql2/promise');
require('dotenv').config({
    path: require('path').resolve(__dirname, '../.env')  // To make sure the .env file is loaded from any location
});
    
const  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
});


(async () => {
    try {
        const conn = await pool.getConnection();
        console.log('Database connected successfully');
        conn.release();
    } catch (error) {
        console.error('Database connection failed:', error);
        
    }
})();

module.exports = pool;
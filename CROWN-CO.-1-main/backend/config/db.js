const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'crownuser',
  password: process.env.DB_PASSWORD || 'crownpassword',
  database: process.env.DB_NAME || 'crown_co',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;

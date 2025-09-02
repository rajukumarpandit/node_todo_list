const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Raju@123',   // change this if needed
  database: 'msms', // replace with your DB
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool.promise();

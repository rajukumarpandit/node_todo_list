const db = require('../config/db');

exports.getAllUsers = async () => {
  const [rows] = await db.query('SELECT * FROM useraccount');
  console.log(rows);
  return rows;
};

exports.createUser = async ({email, password }) => {
  const [result] = await db.query('INSERT INTO useraccount ( email, password) VALUES (?, ?)', [email,password]);
  return result.insertId;
};

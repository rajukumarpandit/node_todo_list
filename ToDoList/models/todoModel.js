const db = require('../config/db');

exports.getAll = async () => {
  const [rows] = await db.query('SELECT * FROM todos');
  return rows;
};

exports.create = async (title) => {
  const [result] = await db.query('INSERT INTO todos (title) VALUES (?)', [title]);
  return result.insertId;
};

exports.update = async (id, completed) => {
  const [result] = await db.query('UPDATE todos SET completed = ? WHERE id = ?', [completed, id]);
  return result.affectedRows;
};

exports.remove = async (id) => {
  const [result] = await db.query('DELETE FROM todos WHERE id = ?', [id]);
  return result.affectedRows;
};

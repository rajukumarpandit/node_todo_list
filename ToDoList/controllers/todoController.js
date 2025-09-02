const Todo = require('../models/todoModel');

exports.getAllTodos = async (req, res) => {
  const todos = await Todo.getAll();  // ✅ this function must exist in the model
  res.json(todos);
};

exports.createTodo = async (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).send('Title is required');
  }
  await Todo.create(title);
  res.redirect('/create-todo.html');
};

exports.updateTodo = async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const updated = await Todo.update(id, completed);
  res.json({ message: updated ? 'Updated' : 'Not found' });
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  const deleted = await Todo.remove(id);
  res.json({ message: deleted ? 'Deleted' : 'Not found' });
};

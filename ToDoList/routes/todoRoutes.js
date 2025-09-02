const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

router.get('/', todoController.getAllTodos);         // ✅ must be defined
router.post('/', todoController.createTodo);         // ✅ must be defined
router.put('/:id', todoController.updateTodo);       // ✅ must be defined
router.delete('/:id', todoController.deleteTodo);    // ✅ must be defined

module.exports = router;

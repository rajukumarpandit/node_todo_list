const express = require('express');
const bodyParser = require('body-parser');
const todoRoutes = require('./routes/todoRoutes');
const path = require('path');

const app = express();

// Parse form data
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve static HTML pages from "views" folder
app.use(express.static(path.join(__dirname, 'views')));

// Register API routes
app.use('/api/todos', todoRoutes);

module.exports = app;

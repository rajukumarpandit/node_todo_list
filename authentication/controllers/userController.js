const User = require('../models/userModel');

exports.listUsers = async (req, res) => {
  try {
    const users = await User.getAllUsers();
    res.render('users', { users }); // if using views
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.createUser = async (req, res) => {
  try {
    await User.createUser(req.body);
    res.redirect('/users');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

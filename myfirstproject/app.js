// app.js
const express = require('express');
require('dotenv').config();
const db = require('./db');
const path = require('path');
const app = express();
// app.use(express.json());
app.use(express.static('public'));
// Test route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/login.html'));
});

// Test MySQL route
app.get('/users', (req, res) => {
  db.query('SELECT * FROM useraccount', (err, results) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'DB Error' });
    }
    res.json(results);
  });
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  console.log(email);

  try {
    const result = await db.query('SELECT * FROM useraccount WHERE Email_ID = $1', [email]);
    const user = result.rows[0];
    console.log(user);
    if (user && await bcrypt.compare(password, user.password)) {
      res.send('✅ Login successful');
    } else {
      res.send('❌ Invalid email or password');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

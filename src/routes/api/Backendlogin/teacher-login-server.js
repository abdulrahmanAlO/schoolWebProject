const express = require('express');
const app = express();

app.use(express.json()); // Middleware to parse JSON request bodies

// Teacher Login Route
app.post('/api/teacher-login', (req, res) => {
  const { username, password } = req.body;

  // Validate input
  if (!username || !password) {
    return res.status(400).send({ message: 'Username and password are required.' });
  }

  // Validate teacher credentials
  if (username === 'teacher1' && password === 'teacherpassword') {
    return res.status(200).send({ message: 'Teacher login successful' });
  } else {
    return res.status(401).send({ message: 'Invalid teacher credentials' });
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

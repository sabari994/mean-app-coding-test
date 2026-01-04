const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const db = require('../config/mysql');


router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword],
      (err) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ 
                message: 'Username already exists' 
            });
          }
          return res.status(500).json({ 
            message: 'Database error', 
            error: err.message 
        });
        }
        res.status(201).json({ 
            message: 'User registered successfully' 
        });
      }
    );
  } catch (error) {
    res.status(500).json({ 
        message: 'Registration failed', 
        error: error.message 
    });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    db.query(
      'SELECT * FROM users WHERE username = ?',[username],async (err, results) => {
        try {
          if (err) return res.status(500).json({ 
            message: 'Database error', 
            error: err.message 
        });
          
          if (results.length === 0) {
            return res.status(401).json({ 
                message: 'User not found' 
            });
          }

          const user = results[0];
          
          const isMatch = await bcrypt.compare(password, user.password);

          if (!isMatch) {
            return res.status(401).json({ 
                message: 'Invalid credentials' 
            });
          }

          const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
          );

          res.json({ 
            token, 
            username: user.username 
        });
        } catch (innerError) {
          res.status(500).json({ 
            message: 'Login processing error', 
            error: innerError.message 
        });
        }
      }
    );
  } catch (error) {
    res.status(500).json({ 
        message: 'Server error during login', 
        error: error.message 
    });
  }
});

module.exports = router;
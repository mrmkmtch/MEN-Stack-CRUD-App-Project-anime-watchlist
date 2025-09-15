const express = require('express');
const User = require('../models/user');
const router = express.Router();

router.get('/register', (req, res) => {
  res.render('auth/register');
});

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.render('auth/register', { 
        error: 'Username or email already exists' 
      });
    }
    
    const newUser = new User({
      username,
      email,
      password
    });
    
    await newUser.save();
    
    req.session.userId = newUser._id;
    req.session.username = newUser.username;
    
    res.redirect('/anime');
    
  } catch (error) {
    res.render('auth/register', { error: 'Registration failed' });
  }
});

router.get('/login', (req, res) => {
  res.render('auth/login');
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    });
    
    if (!user) {
      return res.render('auth/login', { 
        error: 'Invalid username or password' 
      });
    }
    
    if (user.password !== password) {
      return res.render('auth/login', { 
        error: 'Invalid username or password' 
      });
    }
    
    req.session.userId = user._id;
    req.session.username = user.username;
    
    res.redirect('/anime');
    
  } catch (error) {
    res.render('auth/login', { error: 'Login failed' });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    res.redirect('/');
  });
});

module.exports = router;
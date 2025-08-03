const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Register user
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log('Registration attempt:', { username, email, password });

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log('User already exists:', email);
      return res.status(400).json({ 
        message: 'User already exists',
        field: 'email'
      });
    }

    // Create user with plain text password
    const user = await User.create({
      username,
      email,
      password
    });

    console.log('User created successfully:', {
      id: user._id,
      email: user.email,
      password: user.password
    });

    res.status(201).json({
      user: {
        _id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    console.log('Login attempt:', { 
      email: req.body.email,
      password: req.body.password 
    });
    
    const { email, password } = req.body;

    // Validate request
    if (!email || !password) {
      console.log('Missing credentials:', { email: !!email, password: !!password });
      return res.status(400).json({ 
        message: 'Please provide email and password',
        field: !email ? 'email' : 'password'
      });
    }

    // Check for user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.log('User not found:', email);
      return res.status(400).json({ 
        message: 'No account found with this email',
        field: 'email'
      });
    }

    console.log('Found user:', { 
      id: user._id,
      email: user.email,
      storedPassword: user.password,
      inputPassword: password
    });

    // Check password (direct comparison)
    if (password !== user.password) {
      console.log('Password mismatch:', {
        stored: user.password,
        provided: password
      });
      return res.status(400).json({ 
        message: 'Incorrect password',
        field: 'password'
      });
    }

    console.log('Login successful:', { userId: user._id, email: user.email });

    // Send response
    res.json({
      user: {
        _id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.username = req.body.username || user.username;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Toggle favorite recipe (protected route)
router.post('/favorites/:recipeId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const recipeId = req.params.recipeId;

    const favoriteIndex = user.favorites.indexOf(recipeId);
    
    if (favoriteIndex === -1) {
      // Add to favorites
      user.favorites.push(recipeId);
    } else {
      // Remove from favorites
      user.favorites.splice(favoriteIndex, 1);
    }

    await user.save();
    res.json({ favorites: user.favorites });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router; 
const express = require('express');
const User = require('../models/User');
const UserActivity = require('../models/UserActivity');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all users
router.get('/users', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all user activities
router.get('/activities', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

  try {
    const activities = await UserActivity.find().populate('userId', 'name email');
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
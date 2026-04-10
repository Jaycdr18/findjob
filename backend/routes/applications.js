const express = require('express');
const Application = require('../models/Application');
const UserActivity = require('../models/UserActivity');
const auth = require('../middleware/auth');

const router = express.Router();

// Apply for job
router.post('/', auth, async (req, res) => {
  const { jobId } = req.body;
  try {
    const application = new Application({ userId: req.user.id, jobId });

    // Log apply activity
    const activity = new UserActivity({ userId: req.user.id, action: 'apply', details: `Applied for job ${jobId}` });
    await activity.save();

    await application.save();
    res.status(201).json({ message: 'Application submitted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get applications for user
router.get('/my', auth, async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id }).populate('jobId');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all applications (for admin)
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

  try {
    const applications = await Application.find().populate('userId jobId');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
const express = require('express');
const Job = require('../models/Job');
const UserActivity = require('../models/UserActivity');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Search jobs (simple search by title or company)
router.get('/search', auth, async (req, res) => {
  const { query } = req.query;
  try {
    const jobs = await Job.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { company: { $regex: query, $options: 'i' } }
      ]
    });

    // Log search activity
    const activity = new UserActivity({ userId: req.user.id, action: 'search', details: `Searched for: ${query}` });
    await activity.save();

    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add job (for admin or demo)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });

  const { title, description, company, location, salary } = req.body;
  const job = new Job({ title, description, company, location, salary });
  try {
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
const mongoose = require('mongoose');
const Job = require('./models/Job');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Seeding...');

    // Seed admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({ name: 'Admin', email: 'admin@jobportal.com', password: hashedPassword, role: 'admin' });
    await admin.save();
    console.log('Admin created: admin@jobportal.com / admin123');

    // Seed jobs
    const jobs = [
      { title: 'Software Engineer', description: 'Develop software', company: 'Tech Corp', location: 'NY', salary: '100k' },
      { title: 'Designer', description: 'Design UI', company: 'Design Inc', location: 'LA', salary: '80k' },
    ];
    await Job.insertMany(jobs);
    console.log('Jobs seeded');
    process.exit();
  })
  .catch(err => console.log(err));
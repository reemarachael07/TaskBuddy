
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/tasks', taskRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });

// Test route
app.get('/', (req, res) => {
  res.send('TaskBuddy Backend is Running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

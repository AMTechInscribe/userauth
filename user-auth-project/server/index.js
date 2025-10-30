// Load environment variables
require('dotenv').config();

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173' })); // Allow frontend (Vite/React) to connect
app.use(express.json()); // Parse JSON request body

// ✅ Root route (to check if server is running)
app.get('/', (req, res) => {
  res.send('Server is running fine 🚀');
});

// ✅ Auth routes (Register & Login)
app.use('/api', authRoutes);

// ✅ Database connection and server start
async function start() {
  try {
    // Connect to MongoDB (edit .env if needed)
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/userauth', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ MongoDB connected successfully');

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

// Start the app
start();

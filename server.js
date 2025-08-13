const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const playerRoutes = require('./routes/playerRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const teamRoutes = require('./routes/teamRoutes');

dotenv.config();

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Routes
app.use('/api/players', playerRoutes);
app.use('/api/teams', teamRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
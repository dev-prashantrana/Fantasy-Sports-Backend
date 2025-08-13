const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:       { type: String, required: true },
  players:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }],
  totalPrice: { type: Number, default: 0 },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('Team', teamSchema);
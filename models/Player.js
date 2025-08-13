const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  team:       { type: String, required: true },
  position:   { type: String, required: true },
  price:      { type: Number, required: true },
  points:     { type: Number, default: 0 },
  imageUrl:   { type: String },
  isActive:   { type: Boolean, default: true }
});

module.exports = mongoose.model('Player', playerSchema);
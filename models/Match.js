const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  date:       { type: Date, required: true },
  opponent:   { type: String, required: true },
  stats: [{
    playerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    goals:     { type: Number, default: 0 },
    assists:   { type: Number, default: 0 },
    saves:     { type: Number, default: 0 },
    yellowCard:{ type: Number, default: 0 },
    redCard:   { type: Number, default: 0 }
  }]
});

module.exports = mongoose.model('Match', matchSchema);
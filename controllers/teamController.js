const Team = require('../models/Team');
const Player = require('../models/Player');

const MAX_TEAM_SIZE = 11;
const MAX_BUDGET = 100;

exports.createTeam = async (req, res) => {
  try {
    const { name, playerIds } = req.body;

    if (!playerIds || playerIds.length > MAX_TEAM_SIZE) {
      return res.status(400).json({ error: `Team must have up to ${MAX_TEAM_SIZE} players.` });
    }

    const players = await Player.find({ _id: { $in: playerIds } });
    const totalPrice = players.reduce((sum, p) => sum + p.price, 0);

    if (totalPrice > MAX_BUDGET) {
      return res.status(400).json({ error: `Team exceeds budget of ${MAX_BUDGET}` });
    }

    const team = await Team.create({
      userId: req.user ? req.user.id : null, // optional for now
      name,
      players: playerIds,
      totalPrice
    });

    res.status(201).json(team);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find().populate('players');
    res.status(200).json(teams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const express = require('express');
const router = express.Router();
const {
  createPlayer,
  getPlayers,
  updatePlayer,
  deletePlayer
} = require('../controllers/playerController');

// No auth middleware for now
router.post('/', createPlayer);     // Add player
router.get('/', getPlayers);        // List players
router.put('/:id', updatePlayer);   // Update player
router.delete('/:id', deletePlayer);// Delete player

module.exports = router;
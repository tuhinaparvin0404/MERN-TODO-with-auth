const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const TodoHistory = require('../models/TodoHistory');

// @route   GET api/history
// @desc    Get user's todo history
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const history = await TodoHistory.find({ user: req.user.id })
            .sort({ timestamp: -1 })
            .limit(50); // Limit to last 50 actions for performance
        res.json(history);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

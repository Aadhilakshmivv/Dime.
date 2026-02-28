const express = require('express');
const router = express.Router();
const Friend = require('../models/Friend');

router.get('/', async (req, res) => {
  try {
    const friends = await Friend.find().sort({ lastUpdated: -1 });
    res.json(friends);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const { name, amount, owes, status } = req.body;
    const friend = await Friend.findOneAndUpdate(
      { name },
      { $inc: { amount: amount }, owes, status, lastUpdated: new Date() },
      { new: true, upsert: true }
    );
    res.status(201).json(friend);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

module.exports = router;
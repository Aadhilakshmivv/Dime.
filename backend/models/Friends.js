const mongoose = require('mongoose');

const FriendSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  amount: { type: Number, default: 0 },
  owes: { type: Boolean, default: true },
  status: { type: String, default: 'Settled' },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Friend', FriendSchema);
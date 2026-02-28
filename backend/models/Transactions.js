const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  user: { type: String, required: true },
  amt: { type: Number, required: true },
  cat: { type: String, required: true },
  type: { type: String, default: 'expense' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
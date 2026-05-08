const mongoose = require('mongoose');

const debtSchema = new mongoose.Schema({
  creditor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  debtor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount:      { type: Number, required: true, min: 1000 },
  description: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ['pending', 'settled', 'partial'],
    default: 'pending'
  },
  paidAmount: {
    type: Number,
    required: false,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Debt', debtSchema);
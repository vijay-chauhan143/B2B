const mongoose = require('mongoose');

const interestSchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  },
  { timestamps: true }
);

// Prevent duplicate interest from same user for same item
interestSchema.index({ itemId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model('Interest', interestSchema);

const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    areaCode: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    City: { type: String, trim: true },
    Bedrooms: { type: Number, min: 0 },
    Bathrooms: { type: Number, min: 0 },
    // SquareFeet: { type: Number, min: 0 },
    status: { type: String, enum: ['Available', 'Pending', 'Sold', 'Inactive'], default: 'Available' },
    description: { type: String },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Indexes for common queries
itemSchema.index({ category: 1 });
itemSchema.index({ areaCode: 1 });
itemSchema.index({ price: 1 });
itemSchema.index({ status: 1 });
itemSchema.index({ category: 1, areaCode: 1, price: 1 });

module.exports = mongoose.model('Item', itemSchema);

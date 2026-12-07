const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  make: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  specs: { type: String, required: true },
  rating: { type: String, default: '★★★★★ (New)' },
  inStock: { type: Number, default: 20 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

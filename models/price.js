const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  productId: Number,
  value: Number,
  currency_code: { type: String, default: "USD" }
});

module.exports = mongoose.model('Price', priceSchema);

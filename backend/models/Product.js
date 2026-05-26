const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  barcode: {
    type: String,
    unique: true,
  },
  price: {
    type: Number,
    required: true,
  },
  cost: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    default: 'General',
  },
  branch: {
    type: String,
    default: 'Trung tâm',
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
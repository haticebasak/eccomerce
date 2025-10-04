const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: [String], 
    required: true
  },
  category: {
    type: String,
    required: true
  },
  subCategory: {
    type: String,
    required: true
  },
  sizes: {
    type: [String],
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  bestseller: {
    type: Boolean,
    default: false
  },
  quantity:{type:Number,default:1}
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;

const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
  image: {
    type: String, 
    required: [true, 'Image URL is required'],
    trim: true
  },
  company: {
    type: String, 
    required: [true, 'Company name is required'],
    trim: true
  },
  item_name: {
    type: String,
    trim: true
  },
  original_price: {
    type: Number,
    min: [0, 'Original price cannot be negative']
  },
  current_price: {
    type: Number,
    min: [100, 'Price cannot be below 100'], 
    required: [true, 'Current price is required']
  },
  discount_percentage: {
    type: Number,
    min: [0, 'Discount cannot be negative'],
    max: [100, 'Discount cannot exceed 100%']
  },
  rating: {
    stars: {
      type: Number,
      min: 0,
      max: 5
    },  
    count: {
      type: Number,
      min: 0
    }
  },
  inCart: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

// IMPORTANT: Use a proper collection name
const product = mongoose.model('Product', productSchema, 'products');
exports.exportedModel = product;
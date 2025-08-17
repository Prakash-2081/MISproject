const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
image: {type: String, required: true}, // String is shorthand for {type: String}
company: {type: String, required: true},
item_name: {type: String},
original_price: {type: Number},
current_price: {type: Number,min:[100,'Price cannot be below 100'], required: true},
discount_percentage: {type: Number,max:[50,'problem in Discount']},
rating: {
    stars: Number,  
    count: Number
  }  

});
const product=mongoose.model('mydatabase',productSchema);
exports.exportedModel=product;
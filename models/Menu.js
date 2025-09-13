// models/Menu.js
const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  item: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  isVeg: {
    type: Boolean,
    required: true
  },
  category: {
    type: String,
    enum: ['starter', 'main-course', 'dessert', 'beverage'],
    required: true
  },
  available: {
    type: Boolean,
    default: true
  }
});

// Export the model
const Menu = mongoose.model("Menu", menuSchema);
module.exports = Menu;

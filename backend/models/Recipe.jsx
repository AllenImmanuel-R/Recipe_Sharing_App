const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title:       { type: String, required: true },
  ingredients: [String],
  steps:       String,
  imageUrl:    String,
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recipe', recipeSchema);

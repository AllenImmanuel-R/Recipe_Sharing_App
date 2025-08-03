const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all recipes with pagination and search
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';

    const query = search
      ? { title: { $regex: search, $options: 'i' } }
      : {};

    const recipes = await Recipe.find(query)
      .populate('creator', 'username')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Recipe.countDocuments(query);

    res.json({
      recipes,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalRecipes: total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single recipe
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('creator', 'username')
      .populate('likes', 'username');
    
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create recipe
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    console.log('Received request body:', req.body);
    console.log('Received file:', req.file);
    console.log('User ID:', req.user._id);

    // Validate required fields
    const requiredFields = ['title', 'description', 'cookingTime', 'difficulty', 'ingredients', 'instructions'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        message: `Missing required fields: ${missingFields.join(', ')}` 
      });
    }

    const recipeData = {
      ...req.body,
      creator: req.user._id,
      image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null
    };

    // Parse ingredients and instructions from JSON strings
    try {
      if (typeof recipeData.ingredients === 'string') {
        recipeData.ingredients = JSON.parse(recipeData.ingredients);
      }
      if (typeof recipeData.instructions === 'string') {
        recipeData.instructions = JSON.parse(recipeData.instructions);
      }
    } catch (parseError) {
      console.error('Error parsing JSON:', parseError);
      return res.status(400).json({ 
        message: 'Invalid ingredients or instructions format' 
      });
    }

    console.log('Creating recipe with data:', recipeData);
    const recipe = await Recipe.create(recipeData);
    console.log('Recipe created successfully:', recipe);
    
    // Populate creator field before sending response
    const populatedRecipe = await Recipe.findById(recipe._id).populate('creator', 'username');
    res.status(201).json(populatedRecipe);
  } catch (error) {
    console.error('Error creating recipe:', error);
    res.status(400).json({ 
      message: error.message || 'Error creating recipe',
      details: error.stack
    });
  }
});

// Update recipe
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Check if user is creator
    if (recipe.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updateData = {
      ...req.body,
      image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : recipe.image
    };

    // Parse ingredients and instructions from JSON strings if they exist
    if (typeof updateData.ingredients === 'string') {
      updateData.ingredients = JSON.parse(updateData.ingredients);
    }
    if (typeof updateData.instructions === 'string') {
      updateData.instructions = JSON.parse(updateData.instructions);
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('creator', 'username');

    res.json(updatedRecipe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete recipe
router.delete('/:id', protect, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Check if user is creator
    if (recipe.creator.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await recipe.deleteOne();
    res.json({ message: 'Recipe removed' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Like/Unlike recipe
router.post('/:id/like', protect, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    const likeIndex = recipe.likes.indexOf(req.user._id);
    
    if (likeIndex === -1) {
      // Add like
      recipe.likes.push(req.user._id);
    } else {
      // Remove like
      recipe.likes.splice(likeIndex, 1);
    }

    await recipe.save();
    res.json(recipe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router; 
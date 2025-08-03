const Recipe = require('../models/Recipe');

exports.addRecipe = async (req, res) => {
  try {
    const { title, ingredients, steps } = req.body;
    const imageUrl = req.file?.filename;
    const recipe = new Recipe({
      userId: req.userId,
      title,
      ingredients,
      steps,
      imageUrl
    });
    await recipe.save();
    res.status(201).json(recipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUserRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ userId: req.userId });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchRecipes = async (req, res) => {
  try {
    const query = req.query.q;
    const recipes = await Recipe.find({ title: new RegExp(query, 'i') });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

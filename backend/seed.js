const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
const recipes = require('./data/recipes');

// MongoDB connection string - using existing recipe-app database
const MONGODB_URI = 'mongodb://127.0.0.1:27017/recipe-app';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Insert new recipes without clearing existing ones
      const result = await Recipe.insertMany(recipes);
      console.log(`Successfully added ${result.length} recipes to the database`);
      
      // Close the connection
      mongoose.connection.close();
      console.log('Database connection closed');
    } catch (error) {
      console.error('Error seeding database:', error);
      mongoose.connection.close();
    }
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  }); 
import React from 'react';

function RecipeCard({ recipe }) {
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    // Remove any leading slash if it exists
    const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
    const fullUrl = `http://localhost:5000/uploads/${cleanPath}`;
    console.log('Attempting to load image from:', fullUrl);
    return fullUrl;
  };

  console.log('Recipe data:', recipe);

  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      {recipe.image && (
        <img 
          src={getImageUrl(recipe.image)} 
          alt={recipe.title} 
          className="recipe-image"
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          onError={(e) => {
            console.error('Failed to load image:', e.target.src);
            e.target.style.display = 'none';
          }}
          onLoad={() => console.log('Image loaded successfully:', recipe.image)}
        />
      )}
      <p><strong>Description:</strong> {recipe.description}</p>
      <p><strong>Cooking Time:</strong> {recipe.cookingTime} minutes</p>
      <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
      <p><strong>Ingredients:</strong> {recipe.ingredients.join(', ')}</p>
      <p><strong>Instructions:</strong> {recipe.instructions.join(', ')}</p>
    </div>
  );
}

export default RecipeCard;

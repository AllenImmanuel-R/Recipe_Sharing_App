import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addRecipe } from '../services/recipeService';

function AddRecipe() {
  const [form, setForm] = useState({ title: '', ingredients: '', steps: '' });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', form.title);
    data.append('ingredients', form.ingredients.split(','));
    data.append('steps', form.steps);
    data.append('image', image);

    await addRecipe(data);
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Ingredients (comma-separated)" onChange={(e) => setForm({ ...form, ingredients: e.target.value })} />
      <textarea placeholder="Steps" onChange={(e) => setForm({ ...form, steps: e.target.value })} />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button type="submit">Add Recipe</button>
    </form>
  );
}

export default AddRecipe;

const API = 'http://localhost:5000/api/recipes';

export const addRecipe = async (formData) => {
  const token = localStorage.getItem('token');
  const res = await fetch(API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return res.json();
};

export const getAllRecipes = async () => {
  const res = await fetch(`${API}/search?q=`);
  return res.json();
};

export const searchRecipes = async (q) => {
  const res = await fetch(`${API}/search?q=${q}`);
  return res.json();
};

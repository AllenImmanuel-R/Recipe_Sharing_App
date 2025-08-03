import { useState, useCallback } from 'react';

const API_URL = 'http://localhost:5000/api';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getRecipes = useCallback(async (page = 1, limit = 10, search = '') => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      const response = await fetch(
        `${API_URL}/recipes?page=${page}&limit=${limit}&search=${search}`,
        {
          headers: {
            'Authorization': userId
          }
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setRecipes(data.recipes);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getRecipeById = async (id) => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_URL}/recipes/${id}`, {
        headers: {
          'Authorization': userId
        }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createRecipe = async (recipeData) => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      
      // Debug log for FormData contents
      console.log('FormData contents:');
      for (let pair of recipeData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
      }

      const response = await fetch(`${API_URL}/recipes`, {
        method: 'POST',
        headers: {
          'Authorization': userId
        },
        body: recipeData
      });

      // Log the raw response
      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      const data = await response.json();
      console.log('Server response data:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create recipe');
      }

      // Update local state with new recipe
      setRecipes(prev => [data, ...prev]);
      
      // Also fetch fresh data from server
      await getRecipes();
      
      return data;
    } catch (err) {
      console.error('Error creating recipe:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateRecipe = async (id, recipeData) => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_URL}/recipes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': userId
        },
        body: JSON.stringify(recipeData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setRecipes(prev => prev.map(recipe => 
        recipe._id === id ? data : recipe
      ));
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteRecipe = async (id) => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_URL}/recipes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': userId
        }
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }
      setRecipes(prev => prev.filter(recipe => recipe._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (id) => {
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`${API_URL}/recipes/${id}/like`, {
        method: 'POST',
        headers: {
          'Authorization': userId
        }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    recipes,
    loading,
    error,
    getRecipes,
    getRecipeById,
    createRecipe,
    updateRecipe,
    deleteRecipe,
    toggleLike
  };
}; 
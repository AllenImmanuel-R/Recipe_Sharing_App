import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useRecipes } from '../hooks/useRecipes';

const RecipeForm = ({ initialData, onSuccess }) => {
  const { updateRecipe } = useRecipes();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cookingTime: '',
    difficulty: 'medium',
    ingredients: [''],
    instructions: [''],
    image: null
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        cookingTime: initialData.cookingTime || '',
        difficulty: initialData.difficulty || 'medium',
        ingredients: initialData.ingredients || [''],
        instructions: initialData.instructions || [''],
        image: null
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (index, value, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (index, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'ingredients' || key === 'instructions') {
          formDataToSend.append(key, JSON.stringify(formData[key]));
        } else if (formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      });

      await updateRecipe(initialData._id, formDataToSend);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error('Error updating recipe:', err);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            multiline
            rows={3}
            required
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Cooking Time (minutes)"
            name="cookingTime"
            type="number"
            value={formData.cookingTime}
            onChange={handleChange}
            required
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Difficulty</InputLabel>
            <Select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              label="Difficulty"
              required
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Ingredients
          </Typography>
          {formData.ingredients.map((ingredient, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                fullWidth
                label={`Ingredient ${index + 1}`}
                value={ingredient}
                onChange={(e) => handleArrayChange(index, e.target.value, 'ingredients')}
                required
              />
              <IconButton
                onClick={() => removeArrayItem(index, 'ingredients')}
                disabled={formData.ingredients.length === 1}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
          <Button
            startIcon={<AddIcon />}
            onClick={() => addArrayItem('ingredients')}
            sx={{ mt: 1 }}
          >
            Add Ingredient
          </Button>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Instructions
          </Typography>
          {formData.instructions.map((instruction, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                fullWidth
                label={`Step ${index + 1}`}
                value={instruction}
                onChange={(e) => handleArrayChange(index, e.target.value, 'instructions')}
                multiline
                rows={2}
                required
              />
              <IconButton
                onClick={() => removeArrayItem(index, 'instructions')}
                disabled={formData.instructions.length === 1}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
          <Button
            startIcon={<AddIcon />}
            onClick={() => addArrayItem('instructions')}
            sx={{ mt: 1 }}
          >
            Add Step
          </Button>
        </Grid>

        <Grid item xs={12}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
          >
            Update Recipe
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RecipeForm; 
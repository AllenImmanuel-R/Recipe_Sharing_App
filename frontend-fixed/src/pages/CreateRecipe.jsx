import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  IconButton,
  Alert,
  CircularProgress,
  Card,
  CardMedia,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import { useRecipes } from '../hooks/useRecipes';

const validationSchema = Yup.object({
  title: Yup.string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  description: Yup.string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be at most 500 characters'),
  cookingTime: Yup.number()
    .required('Cooking time is required')
    .min(1, 'Cooking time must be at least 1 minute')
    .max(1000, 'Cooking time must be at most 1000 minutes'),
  difficulty: Yup.string().required('Difficulty is required'),
  ingredients: Yup.array()
    .of(Yup.string().required('Ingredient is required'))
    .min(1, 'At least one ingredient is required'),
  instructions: Yup.array()
    .of(Yup.string().required('Instruction is required'))
    .min(1, 'At least one instruction is required'),
  image: Yup.mixed()
    .required('Image is required')
    .test('fileSize', 'File size is too large', (value) => {
      if (!value) return true;
      return value.size <= 5000000; // 5MB
    })
    .test('fileType', 'Unsupported file type', (value) => {
      if (!value) return true;
      console.log('File type:', value.type); // Debug log
      return ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(value.type.toLowerCase());
    }),
});

const CreateRecipe = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();
  const { createRecipe } = useRecipes();

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      cookingTime: '',
      difficulty: '',
      ingredients: [''],
      instructions: [''],
      image: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setError('');
      try {
        const formData = new FormData();
        Object.keys(values).forEach((key) => {
          if (key === 'ingredients' || key === 'instructions') {
            formData.append(key, JSON.stringify(values[key]));
          } else {
            formData.append(key, values[key]);
          }
        });

        await createRecipe(formData);
        navigate('/');
      } catch (err) {
        setError(err.response?.data?.message || 'Error creating recipe');
      } finally {
        setLoading(false);
      }
    },
  });

  const handleAddField = (field) => {
    formik.setFieldValue(field, [...formik.values[field], '']);
  };

  const handleRemoveField = (field, index) => {
    const newValues = formik.values[field].filter((_, i) => i !== index);
    formik.setFieldValue(field, newValues);
  };

  const handleImageChange = (event) => {
    const file = event.currentTarget.files[0];
    if (file) {
      console.log('Selected file:', {
        name: file.name,
        type: file.type,
        size: file.size
      });
      formik.setFieldValue('image', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Create New Recipe
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                name="title"
                label="Title"
                value={formik.values.title}
                onChange={formik.handleChange}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                name="description"
                label="Description"
                value={formik.values.description}
                onChange={formik.handleChange}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                name="cookingTime"
                label="Cooking Time (minutes)"
                value={formik.values.cookingTime}
                onChange={formik.handleChange}
                error={formik.touched.cookingTime && Boolean(formik.errors.cookingTime)}
                helperText={formik.touched.cookingTime && formik.errors.cookingTime}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                name="difficulty"
                label="Difficulty"
                value={formik.values.difficulty}
                onChange={formik.handleChange}
                error={formik.touched.difficulty && Boolean(formik.errors.difficulty)}
                helperText={formik.touched.difficulty && formik.errors.difficulty}
                SelectProps={{
                  native: true,
                  displayEmpty: true,
                }}
                InputLabelProps={{
                  shrink: true,
                }}
              >
                <option value="">Select difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Ingredients
              </Typography>
              {formik.values.ingredients.map((ingredient, index) => (
                <Box key={index} sx={{ display: 'flex', mb: 1 }}>
                  <TextField
                    fullWidth
                    name={`ingredients[${index}]`}
                    label={`Ingredient ${index + 1}`}
                    value={ingredient}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.ingredients?.[index] &&
                      Boolean(formik.errors.ingredients?.[index])
                    }
                    helperText={
                      formik.touched.ingredients?.[index] &&
                      formik.errors.ingredients?.[index]
                    }
                  />
                  {index > 0 && (
                    <IconButton
                      onClick={() => handleRemoveField('ingredients', index)}
                      sx={{ ml: 1 }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Box>
              ))}
              <Button
                startIcon={<AddIcon />}
                onClick={() => handleAddField('ingredients')}
                sx={{ mt: 1 }}
              >
                Add Ingredient
              </Button>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Instructions
              </Typography>
              {formik.values.instructions.map((instruction, index) => (
                <Box key={index} sx={{ display: 'flex', mb: 1 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    name={`instructions[${index}]`}
                    label={`Step ${index + 1}`}
                    value={instruction}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.instructions?.[index] &&
                      Boolean(formik.errors.instructions?.[index])
                    }
                    helperText={
                      formik.touched.instructions?.[index] &&
                      formik.errors.instructions?.[index]
                    }
                  />
                  {index > 0 && (
                    <IconButton
                      onClick={() => handleRemoveField('instructions', index)}
                      sx={{ ml: 1 }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Box>
              ))}
              <Button
                startIcon={<AddIcon />}
                onClick={() => handleAddField('instructions')}
                sx={{ mt: 1 }}
              >
                Add Step
              </Button>
            </Grid>

            <Grid item xs={12}>
              <input
                accept="image/*"
                style={{ display: 'none' }}
                id="image-upload"
                type="file"
                onChange={handleImageChange}
              />
              <label htmlFor="image-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Upload Recipe Image
                </Button>
              </label>
              {formik.touched.image && formik.errors.image && (
                <Typography color="error" variant="caption" display="block">
                  {formik.errors.image}
                </Typography>
              )}
              {imagePreview && (
                <Card sx={{ mt: 2, maxWidth: 400 }}>
                  <CardMedia
                    component="img"
                    image={imagePreview}
                    alt="Recipe preview"
                    sx={{ height: 200, objectFit: 'cover' }}
                  />
                </Card>
              )}
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate(-1)}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : null}
                >
                  {loading ? 'Creating...' : 'Create Recipe'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default CreateRecipe; 
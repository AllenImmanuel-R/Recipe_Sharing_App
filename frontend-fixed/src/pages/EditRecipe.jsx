import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useRecipes } from '../hooks/useRecipes';

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  cookingTime: Yup.number()
    .required('Cooking time is required')
    .min(1, 'Cooking time must be at least 1 minute'),
  difficulty: Yup.string().required('Difficulty is required'),
  ingredients: Yup.array()
    .of(Yup.string().required('Ingredient is required'))
    .min(1, 'At least one ingredient is required'),
  instructions: Yup.array()
    .of(Yup.string().required('Instruction is required'))
    .min(1, 'At least one instruction is required'),
});

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getRecipe, updateRecipe } = useRecipes();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [initialImage, setInitialImage] = useState(null);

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
          } else if (key === 'image' && values[key]) {
            formData.append(key, values[key]);
          }
        });

        await updateRecipe(id, formData);
        navigate(`/recipe/${id}`);
      } catch (err) {
        setError(err.response?.data?.message || 'Error updating recipe');
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await getRecipe(id);
        formik.setValues({
          title: data.title,
          description: data.description,
          cookingTime: data.cookingTime,
          difficulty: data.difficulty,
          ingredients: data.ingredients,
          instructions: data.instructions,
          image: null,
        });
        setInitialImage(data.image);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching recipe');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, getRecipe]);

  const handleAddField = (field) => {
    formik.setFieldValue(field, [...formik.values[field], '']);
  };

  const handleRemoveField = (field, index) => {
    const newValues = formik.values[field].filter((_, i) => i !== index);
    formik.setFieldValue(field, newValues);
  };

  if (loading && !formik.values.title) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Edit Recipe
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
                onChange={(event) => {
                  formik.setFieldValue('image', event.currentTarget.files[0]);
                }}
              />
              <label htmlFor="image-upload">
                <Button variant="outlined" component="span">
                  Change Recipe Image
                </Button>
              </label>
              {formik.values.image ? (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Selected: {formik.values.image.name}
                </Typography>
              ) : initialImage ? (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Current image:
                  </Typography>
                  <img
                    src={initialImage}
                    alt="Current recipe"
                    style={{
                      maxWidth: '200px',
                      maxHeight: '200px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                    }}
                  />
                </Box>
              ) : null}
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate(`/recipe/${id}`)}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={loading && <CircularProgress size={20} />}
                >
                  Update Recipe
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default EditRecipe; 
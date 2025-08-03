import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Timer,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material';
import { useRecipes } from '../hooks/useRecipes';
import { useAuth } from '../context/AuthContext';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getRecipeById, deleteRecipe, toggleLike } = useRecipes();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        console.log('Fetching recipe with ID:', id);
        const data = await getRecipeById(id);
        console.log('Received recipe data:', data);
        setRecipe(data);
      } catch (err) {
        console.error('Error fetching recipe:', err);
        setError(err.message || 'Error fetching recipe');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, getRecipeById]);

  const handleDelete = async () => {
    try {
      await deleteRecipe(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Error deleting recipe');
    }
    setDeleteDialogOpen(false);
  };

  const handleLike = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const updatedRecipe = await toggleLike(id);
      setRecipe(updatedRecipe);
    } catch (err) {
      setError(err.message || 'Error toggling like');
    }
  };

  if (loading) {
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

  if (!recipe) {
    return (
      <Container>
        <Alert severity="info" sx={{ mt: 2 }}>
          Recipe not found
        </Alert>
      </Container>
    );
  }

  // Check if user is the owner, handling both creator and author fields
  const isOwner = user && (recipe.creator?._id === user._id || recipe.author === user._id);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img
              src={recipe.image || 'https://via.placeholder.com/600x400'}
              alt={recipe.title}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '8px',
                objectFit: 'cover',
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Typography variant="h4" component="h1" gutterBottom>
                {recipe.title}
              </Typography>
              <Box>
                <IconButton onClick={handleLike} color="primary">
                  {recipe.likes?.includes(user?._id) ? <Favorite /> : <FavoriteBorder />}
                </IconButton>
                {isOwner && (
                  <>
                    <IconButton
                      onClick={() => navigate(`/edit-recipe/${id}`)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => setDeleteDialogOpen(true)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </>
                )}
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Timer sx={{ mr: 1 }} />
              <Typography variant="body1">
                {recipe.cookingTime} minutes
              </Typography>
              <Chip
                label={recipe.difficulty}
                color={
                  recipe.difficulty === 'Easy'
                    ? 'success'
                    : recipe.difficulty === 'Medium'
                    ? 'warning'
                    : 'error'
                }
                sx={{ ml: 2 }}
              />
            </Box>

            <Typography variant="body1" paragraph>
              {recipe.description}
            </Typography>

            <Typography variant="subtitle2" color="text.secondary">
              By {recipe.creator?.username || 'Anonymous'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Ingredients
            </Typography>
            <List>
              {recipe.ingredients && recipe.ingredients.map((ingredient, index) => (
                <ListItem key={index}>
                  <ListItemText primary={ingredient} />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Instructions
            </Typography>
            <List>
              {recipe.instructions && recipe.instructions.map((instruction, index) => (
                <ListItem key={index}>
                  <ListItemText 
                    primary={`Step ${index + 1}`}
                    secondary={instruction}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>
        </Grid>
      </Paper>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Recipe</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this recipe?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RecipeDetails; 
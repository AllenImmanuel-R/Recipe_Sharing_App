import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../hooks/useRecipes';
import { 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Box,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { Edit, Delete, Favorite, FavoriteBorder } from '@mui/icons-material';
import RecipeForm from '../components/RecipeForm';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { recipes, loading, error, getRecipes, deleteRecipe, toggleLike } = useRecipes();
  const [userRecipes, setUserRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    if (user) {
      getRecipes().then(data => {
        // Filter recipes created by the current user
        const filteredRecipes = data.recipes.filter(
          recipe => recipe.creator?._id === user._id || recipe.author === user._id
        );
        setUserRecipes(filteredRecipes);
      });
    }
  }, [user, getRecipes]);

  const handleEdit = (recipe) => {
    setSelectedRecipe(recipe);
    setIsEditDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        setUserRecipes(prev => prev.filter(recipe => recipe._id !== id));
      } catch (err) {
        console.error('Error deleting recipe:', err);
      }
    }
  };

  const handleLike = async (id) => {
    try {
      await toggleLike(id);
      // Refresh recipes after liking
      const data = await getRecipes();
      const filteredRecipes = data.recipes.filter(
        recipe => recipe.creator?._id === user._id || recipe.author === user._id
      );
      setUserRecipes(filteredRecipes);
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  if (!user) {
    return (
      <Container>
        <Typography variant="h4" sx={{ mt: 4, textAlign: 'center' }}>
          Please log in to view your profile
        </Typography>
      </Container>
    );
  }

  return (
    <Container>
      <Box sx={{ mt: 4, mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar 
          sx={{ width: 100, height: 100 }}
          src={user.profilePicture}
        />
        <Box>
          <Typography variant="h4">{user.username}</Typography>
          <Typography variant="body1" color="text.secondary">
            {user.email}
          </Typography>
        </Box>
      </Box>

      <Typography variant="h5" sx={{ mb: 3 }}>
        My Recipes ({userRecipes.length})
      </Typography>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Grid container spacing={3}>
          {userRecipes.map((recipe) => (
            <Grid item xs={12} sm={6} md={4} key={recipe._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={recipe.image || 'https://via.placeholder.com/300x200'}
                  alt={recipe.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="div">
                    {recipe.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {recipe.description}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <IconButton onClick={() => handleLike(recipe._id)}>
                        {recipe.likes?.includes(user._id) ? <Favorite color="error" /> : <FavoriteBorder />}
                      </IconButton>
                      <Typography variant="body2" component="span">
                        {recipe.likes?.length || 0} likes
                      </Typography>
                    </Box>
                    <Box>
                      <IconButton onClick={() => handleEdit(recipe)}>
                        <Edit />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(recipe._id)}>
                        <Delete />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog 
        open={isEditDialogOpen} 
        onClose={() => setIsEditDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Edit Recipe</DialogTitle>
        <DialogContent>
          {selectedRecipe && (
            <RecipeForm 
              initialData={selectedRecipe}
              onSuccess={() => {
                setIsEditDialogOpen(false);
                getRecipes().then(data => {
                  const filteredRecipes = data.recipes.filter(
                    recipe => recipe.creator?._id === user._id || recipe.author === user._id
                  );
                  setUserRecipes(filteredRecipes);
                });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default Profile; 
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  Box,
  Pagination,
  IconButton,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Favorite, FavoriteBorder, Timer } from '@mui/icons-material';
import { useRecipes } from '../hooks/useRecipes';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const { recipes, loading, error, getRecipes, toggleLike } = useRecipes();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const data = await getRecipes(page, 9, search);
        if (data && data.totalPages) {
          setTotalPages(data.totalPages);
        }
      } catch (err) {
        console.error('Error fetching recipes:', err);
      }
    };

    fetchRecipes();
  }, [page, search, getRecipes, location.key]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleLike = async (recipeId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await toggleLike(recipeId);
    } catch (err) {
      console.error('Error toggling like:', err);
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

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Discover Recipes
        </Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search recipes..."
          value={search}
          onChange={handleSearch}
          sx={{ mb: 2 }}
        />
      </Box>

      <Grid container spacing={4}>
        {recipes && recipes.length > 0 ? (
          recipes.map((recipe) => (
            <Grid item key={recipe._id} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                }}
                onClick={() => navigate(`/recipe/${recipe._id}`)}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={recipe.image || 'https://via.placeholder.com/300x200'}
                  alt={recipe.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {recipe.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Timer sx={{ mr: 1, fontSize: 20 }} />
                    <Typography variant="body2" color="text.secondary">
                      {recipe.cookingTime} mins
                    </Typography>
                  </Box>
                  <Chip
                    label={recipe.difficulty}
                    size="small"
                    color={
                      recipe.difficulty === 'Easy'
                        ? 'success'
                        : recipe.difficulty === 'Medium'
                        ? 'warning'
                        : 'error'
                    }
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {recipe.instructions && recipe.instructions[0]}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 1, display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    By {recipe.creator?.username || 'Unknown'}
                  </Typography>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(recipe._id);
                    }}
                    color="primary"
                  >
                    {recipe.likes?.includes(user?._id) ? (
                      <Favorite />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Typography variant="h6" color="text.secondary">
                No recipes found
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
};

export default Home;

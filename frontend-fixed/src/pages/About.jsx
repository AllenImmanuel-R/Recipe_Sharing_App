import React from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Divider,
} from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PublicIcon from '@mui/icons-material/Public';
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage';
import PeopleIcon from '@mui/icons-material/People';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <RestaurantIcon sx={{ fontSize: 40 }} />,
      title: "Share Your Recipes",
      description: "Upload and share your favorite family recipes with our global community."
    },
    {
      icon: <LocalDiningIcon sx={{ fontSize: 40 }} />,
      title: "Discover New Cuisines",
      description: "Explore recipes from different cultures and expand your culinary horizons."
    },
    {
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      title: "Join a Community",
      description: "Connect with fellow food enthusiasts and share your cooking experiences."
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Hero Section */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 6, 
          borderRadius: 2,
          background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
          color: 'white',
          mb: 4
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          Welcome to Recipe Share
        </Typography>
        <Typography variant="h5" align="center" sx={{ mb: 4, opacity: 0.9 }}>
          Where Every Recipe Tells a Story
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button 
            variant="contained" 
            size="large"
            onClick={() => navigate('/register')}
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.9)'
              }
            }}
          >
            Join Our Community
          </Button>
          <Button 
            variant="outlined" 
            size="large"
            onClick={() => navigate('/')}
            sx={{ 
              borderColor: 'white', 
              color: 'white',
              '&:hover': {
                borderColor: 'white',
                bgcolor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            Explore Recipes
          </Button>
        </Box>
      </Paper>

      {/* Main Content */}
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2, mb: 4 }}>
        <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
          Our Story
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              At Recipe Share, we believe that every dish tells a story—of family, culture, and love. 
              Our platform is a heartfelt effort to bring home-cooked and traditional recipes from 
              kitchens around the world to your screen, wherever you are.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <RestaurantIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
              <Typography variant="h6">
                Preserving Tradition
              </Typography>
            </Box>
            <Typography variant="body1" paragraph>
              From grandmother's age-old spice blends to the comforting stews passed down through 
              generations, our mission is to preserve and share the essence of authentic home cooking. 
              We want to make sure that treasured recipes don't fade with time but instead travel 
              across borders and become part of new traditions.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <FavoriteIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
              <Typography variant="h6">
                For Everyone
              </Typography>
            </Box>
            <Typography variant="body1" paragraph>
              Whether you're a seasoned home cook, a culinary explorer, or someone just starting 
              your food journey, our community invites you to discover, cook, and share the flavors 
              that remind us of home.
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PublicIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
              <Typography variant="h6">
                Our Vision
              </Typography>
            </Box>
            <Typography variant="body1" paragraph>
              Let's take the warmth of home cooking and the richness of tradition—to the world.
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Features Section */}
      <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
        What We Offer
      </Typography>
      <Grid container spacing={4} sx={{ mb: 4 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card 
              sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px)'
                }
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Call to Action */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 2,
          bgcolor: 'primary.light',
          textAlign: 'center'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 2 }}>
          <EmojiFoodBeverageIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          <Typography variant="h4" color="primary.dark">
            Ready to Start Your Culinary Journey?
          </Typography>
        </Box>
        <Typography variant="body1" paragraph sx={{ mb: 3 }}>
          Join our community of food lovers and start sharing your recipes today. 
          Whether you're a seasoned chef or just starting out, there's a place for you here.
        </Typography>
        <Button 
          variant="contained" 
          size="large"
          onClick={() => navigate('/register')}
          sx={{ 
            bgcolor: 'primary.main',
            '&:hover': {
              bgcolor: 'primary.dark'
            }
          }}
        >
          Get Started Now
        </Button>
      </Paper>
    </Container>
  );
};

export default About; 
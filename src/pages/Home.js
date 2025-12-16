import React from 'react';
import { Box, Button, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import TimelineIcon from '@mui/icons-material/Timeline';
import SecurityIcon from '@mui/icons-material/Security';
import AssessmentIcon from '@mui/icons-material/Assessment';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <MedicalServicesIcon fontSize="large" color="primary" />,
      title: 'Early Detection',
      description: 'Identify Parkinson\'s disease in its early stages using advanced machine learning algorithms.',
    },
    {
      icon: <TimelineIcon fontSize="large" color="primary" />,
      title: 'Symptom Analysis',
      description: 'Analyze various symptoms and risk factors to assess the likelihood of Parkinson\'s disease.',
    },
    {
      icon: <SecurityIcon fontSize="large" color="primary" />,
      title: 'Secure & Private',
      description: 'Your health data is encrypted and protected with the highest security standards.',
    },
    {
      icon: <AssessmentIcon fontSize="large" color="primary" />,
      title: 'Detailed Reports',
      description: 'Get comprehensive reports with insights about your health status.',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" gutterBottom>
            Parkinson's Disease Prediction
          </Typography>
          <Typography variant="h5" component="p" gutterBottom>
            Early detection through advanced AI analysis
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              sx={{ mr: 2, mb: { xs: 2, sm: 0 } }}
              onClick={() => navigate('/predict')}
            >
              Start Prediction
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container id="features" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Our Features
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  {feature.icon}
                  <Typography variant="h6" component="h3" gutterBottom sx={{ mt: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;

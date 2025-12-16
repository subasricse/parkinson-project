import React from 'react';
import { Box, Container, Typography, Paper, Grid } from '@mui/material';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import ScienceIcon from '@mui/icons-material/Science';
import PeopleIcon from '@mui/icons-material/People';

export default function About() {
  const features = [
    {
      icon: <MedicalInformationIcon color="primary" sx={{ fontSize: 60 }} />,
      title: 'Advanced Diagnostics',
      description: 'Our system uses state-of-the-art machine learning models to analyze symptoms and predict the likelihood of Parkinson\'s disease with high accuracy.'
    },
    {
      icon: <ScienceIcon color="primary" sx={{ fontSize: 60 }} />,
      title: 'Research-Backed',
      description: 'Developed in collaboration with medical professionals and researchers to ensure the highest standards of accuracy and reliability.'
    },
    {
      icon: <PeopleIcon color="primary" sx={{ fontSize: 60 }} />,
      title: 'User-Centered Design',
      description: 'Designed with patients and healthcare providers in mind, making it easy to use while maintaining clinical relevance.'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        About Our Parkinson's Prediction System
      </Typography>
      
      <Typography variant="h6" paragraph sx={{ mt: 4, mb: 6, lineHeight: 1.8 }}>
        Our mission is to provide an accessible and accurate tool for early detection of Parkinson's disease. 
        By leveraging advanced machine learning algorithms, we aim to assist in the early identification of 
        potential Parkinson's cases, enabling timely intervention and better patient outcomes.
      </Typography>

      <Box sx={{ my: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          How It Works
        </Typography>
        <Typography variant="body1" paragraph>
          Our prediction system analyzes various health parameters and symptoms that are known to be associated 
          with Parkinson's disease. The algorithm processes this information and provides a risk assessment 
          that can be used as a preliminary screening tool.
        </Typography>
      </Box>

      <Box sx={{ my: 8 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Our Approach
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper elevation={3} sx={{ p: 4, height: '100%', textAlign: 'center' }}>
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ my: 8, bgcolor: 'background.paper', p: 4, borderRadius: 2 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Important Note
        </Typography>
        <Typography variant="body1" paragraph>
          This tool is designed to assist healthcare professionals and is not intended to replace clinical diagnosis. 
          Always consult with a qualified healthcare provider for medical advice and diagnosis.
        </Typography>
      </Box>
    </Container>
  );
}

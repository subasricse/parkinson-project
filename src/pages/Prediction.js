import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  CircularProgress,
  Alert,
  Grid,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Prediction = () => {
  const [formData, setFormData] = useState({
    age: 50,
    gender: 'male',
    jitter: 0.005,
    shimmer: 0.02,
    nhr: 0.01,
    hnr: 15,
    rpde: 0.5,
    dfa: 0.6,
    spread1: -5.0,
    spread2: 0.2,
    d2: 2.5,
    ppe: 0.2
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSliderChange = (name) => (e, newValue) => {
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock prediction result (in a real app, this would come from your backend)
      const mockResult = Math.random() > 0.5 ? 'positive' : 'negative';
      setResult(mockResult);
      
    } catch (err) {
      setError('An error occurred while processing your request. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderFormField = (name, label, type = 'number', min = 0, max = 1, step = 0.01) => (
    <Grid item xs={12} sm={6} md={4} key={name}>
      <FormControl fullWidth margin="normal">
        <Typography gutterBottom>
          {label}:
        </Typography>
        <Slider
          name={name}
          value={formData[name]}
          onChange={handleSliderChange(name)}
          min={min}
          max={max}
          step={step}
          valueLabelDisplay="auto"
          aria-labelledby={`${name}-slider`}
        />
        <TextField
          fullWidth
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          size="small"
          variant="outlined"
          inputProps={{
            min,
            max,
            step: step || 'any'
          }}
        />
      </FormControl>
    </Grid>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Parkinson's Disease Prediction
      </Typography>
      
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Enter Patient Information
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="gender-label">Gender</InputLabel>
                <Select
                  labelId="gender-label"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  label="Gender"
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <TextField
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleInputChange}
                  inputProps={{ min: 20, max: 100 }}
                />
              </FormControl>
            </Grid>
            
            {renderFormField('jitter', 'Jitter (%)', 'number', 0, 0.1, 0.001)}
            {renderFormField('shimmer', 'Shimmer (dB)', 'number', 0, 0.5, 0.01)}
            {renderFormField('nhr', 'NHR', 'number', 0, 0.5, 0.01)}
            {renderFormField('hnr', 'HNR (dB)', 'number', 0, 30, 0.5)}
            {renderFormField('rpde', 'RPDE', 'number', 0, 1, 0.01)}
            {renderFormField('dfa', 'DFA', 'number', 0.5, 0.9, 0.01)}
            {renderFormField('spread1', 'Spread1', 'number', -10, 0, 0.1)}
            {renderFormField('spread2', 'Spread2', 'number', 0, 1, 0.01)}
            {renderFormField('d2', 'D2', 'number', 1, 5, 0.1)}
            {renderFormField('ppe', 'PPE', 'number', 0, 1, 0.01)}
            
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                size="large"
                disabled={loading}
                fullWidth
              >
                {loading ? <CircularProgress size={24} /> : 'Predict'}
              </Button>
            </Grid>
          </Grid>
        </form>
        
        {error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}
        
        {result && (
          <Box sx={{ mt: 4, p: 3, bgcolor: result === 'positive' ? '#ffebee' : '#e8f5e9', borderRadius: 1 }}>
            <Typography variant="h6" gutterBottom>
              Prediction Result:
            </Typography>
            <Typography 
              variant="h5" 
              color={result === 'positive' ? 'error' : 'success.main'}
              sx={{ fontWeight: 'bold' }}
            >
              {result === 'positive' 
                ? 'Potential Parkinson\'s Disease Detected' 
                : 'No Significant Indication of Parkinson\'s Disease'}
            </Typography>
            {result === 'positive' && (
              <Typography variant="body2" sx={{ mt: 2 }}>
                Note: This is a preliminary assessment. Please consult with a healthcare professional for a comprehensive evaluation.
              </Typography>
            )}
          </Box>
        )}
      </Paper>
      
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button 
          variant="outlined" 
          color="primary" 
          onClick={() => navigate('/')}
          sx={{ mr: 2 }}
        >
          Back to Home
        </Button>
      </Box>
    </Container>
  );
};

export default Prediction;

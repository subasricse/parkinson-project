import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <MedicalServicesIcon sx={{ display: 'flex', mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: 'flex',
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            PARKINSON PRED
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', ml: 3 }}>
            <Button
              component={Link}
              to="/"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              Home
            </Button>
            <Button
              component={Link}
              to="/about"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              About
            </Button>
            <Button
              component={Link}
              to="/predict"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              Predict
            </Button>
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <Button
              component={Link}
              to="/login"
              variant="outlined"
              sx={{ my: 2, color: 'white', borderColor: 'white', mr: 2 }}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/signup"
              variant="contained"
              color="secondary"
              sx={{ my: 2 }}
            >
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;

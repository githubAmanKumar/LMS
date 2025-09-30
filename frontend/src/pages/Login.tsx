import React from 'react';
import { Container, Paper, Typography } from '@mui/material';

const Login: React.FC = () => {
  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography component="h1" variant="h5" align="center">
          LMS Login
        </Typography>
        <Typography align="center" color="textSecondary" sx={{ mt: 2 }}>
          Login page will be implemented here
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
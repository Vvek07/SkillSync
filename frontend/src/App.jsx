import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import Dashboard from './components/Dashboard';
import Recommendations from './components/Recommendations';
import Admin from './components/Admin';

// Set the base URL for API calls
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Make axios use the base URL and add interceptor for auth token
import axios from 'axios';
axios.defaults.baseURL = API_BASE_URL;

// Add interceptor to include auth token in requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Create a theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Listen for changes in localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically in case of same-tab changes
    const interval = setInterval(() => {
      const currentToken = localStorage.getItem('token');
      if (currentToken !== token) {
        setToken(currentToken);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [token]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public routes without navbar */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected routes with navbar */}
          <Route path="/" element={token ? (
            <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
              <Navbar />
              <Dashboard />
            </div>
          ) : <Navigate to="/login" />} />
          <Route path="/profile" element={token ? (
            <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
              <Navbar />
              <Profile />
            </div>
          ) : <Navigate to="/login" />} />
          <Route path="/recommendations" element={token ? (
            <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
              <Navbar />
              <Recommendations />
            </div>
          ) : <Navigate to="/login" />} />
          <Route path="/admin" element={token ? (
            <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
              <Navbar />
              <Admin />
            </div>
          ) : <Navigate to="/login" />} />
          
          {/* Redirect root to dashboard if logged in, otherwise to login */}
          <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
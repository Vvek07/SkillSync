import React from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar } from '@mui/material';
import { Dashboard as DashboardIcon } from '@mui/icons-material';

const AuthHeader = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', mb: 4 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, mr: 1 }}>
            <DashboardIcon sx={{ fontSize: 20 }} />
          </Avatar>
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              textDecoration: 'none',
            }}
          >
            SkillSync
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AuthHeader;
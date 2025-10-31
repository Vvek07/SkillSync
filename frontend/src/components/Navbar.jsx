import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Avatar,
  Tooltip,
  Divider,
  Badge,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  Lightbulb as LightbulbIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  Logout as LogoutIcon,
  Login as LoginIcon,
  AppRegistration as AppRegistrationIcon,
  Home as HomeIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Help as HelpIcon
} from '@mui/icons-material';

const Navbar = () => {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');
  const [notificationCount, setNotificationCount] = useState(3);
  const navigate = useNavigate();

  // Listen for changes in localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
      setIsAdmin(localStorage.getItem('isAdmin') === 'true');
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically in case of same-tab changes
    const interval = setInterval(() => {
      const currentToken = localStorage.getItem('token');
      const currentIsAdmin = localStorage.getItem('isAdmin') === 'true';
      if (currentToken !== token) {
        setToken(currentToken);
      }
      if (currentIsAdmin !== isAdmin) {
        setIsAdmin(currentIsAdmin);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [token, isAdmin]);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleOpenNotifications = (event) => {
    setAnchorElNotifications(event.currentTarget);
  };

  const handleCloseNotifications = () => {
    setAnchorElNotifications(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    setToken(null);
    setIsAdmin(false);
    navigate('/login');
    handleCloseUserMenu();
  };

  const pages = [
    { name: 'Dashboard', path: '/', icon: <HomeIcon /> },
    { name: 'Profile', path: '/profile', icon: <PersonIcon /> },
    { name: 'Recommendations', path: '/recommendations', icon: <LightbulbIcon /> }
  ];

  if (isAdmin) {
    pages.push({ name: 'Admin', path: '/admin', icon: <AdminPanelSettingsIcon /> });
  }

  const notificationItems = [
    { id: 1, title: 'New job recommendation', description: 'We found 3 new jobs matching your skills', time: '2 hours ago' },
    { id: 2, title: 'Skill milestone reached', description: 'You achieved proficiency in React', time: '1 day ago' },
    { id: 3, title: 'Course completion', description: 'You completed "Docker Fundamentals"', time: '3 days ago' }
  ];

  return (
    <AppBar position="static" sx={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Logo and Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, mr: 1 }}>
            <DashboardIcon sx={{ fontSize: 20 }} />
          </Avatar>
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              fontWeight: 700,
              color: 'primary.main',
              textDecoration: 'none',
            }}
          >
            SkillSync
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
          {pages.map((page) => (
            <Button
              key={page.name}
              component={Link}
              to={page.path}
              sx={{ 
                my: 2, 
                mx: 1, 
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center',
                textTransform: 'none',
                fontWeight: location.pathname === page.path ? 'bold' : 'normal'
              }}
              startIcon={page.icon}
            >
              {page.name}
            </Button>
          ))}
        </Box>

        {/* User Actions */}
        <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
          {token ? (
            <>
              {/* Notifications */}
              <Tooltip title="Notifications">
                <IconButton 
                  onClick={handleOpenNotifications} 
                  sx={{ mr: 1 }}
                >
                  <Badge badgeContent={notificationCount} color="error">
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
              
              {/* User Menu */}
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar sx={{ width: 36, height: 36, bgcolor: 'secondary.main' }}>
                    <PersonIcon sx={{ fontSize: 18 }} />
                  </Avatar>
                </IconButton>
              </Tooltip>
              
              {/* Notifications Menu */}
              <Menu
                sx={{ mt: '45px' }}
                id="notifications-menu"
                anchorEl={anchorElNotifications}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElNotifications)}
                onClose={handleCloseNotifications}
              >
                <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #eee' }}>
                  <Typography variant="subtitle2">Notifications</Typography>
                </Box>
                {notificationItems.map((item) => (
                  <MenuItem key={item.id} onClick={handleCloseNotifications}>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">{item.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{item.description}</Typography>
                      <Typography variant="caption" display="block" color="text.secondary">{item.time}</Typography>
                    </Box>
                  </MenuItem>
                ))}
                <Divider />
                <MenuItem onClick={handleCloseNotifications}>
                  <Typography variant="body2" color="primary">View all notifications</Typography>
                </MenuItem>
              </Menu>
              
              {/* User Menu */}
              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                <MenuItem onClick={handleCloseUserMenu}>
                  <ListItemIcon>
                    <PersonIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Profile</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleCloseUserMenu}>
                  <ListItemIcon>
                    <SettingsIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Settings</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleCloseUserMenu}>
                  <ListItemIcon>
                    <HelpIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Help</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Logout</ListItemText>
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button
                component={Link}
                to="/login"
                sx={{ 
                  my: 1, 
                  mx: 0.5, 
                  color: 'text.primary',
                  display: 'flex',
                  alignItems: 'center',
                  textTransform: 'none'
                }}
                startIcon={<LoginIcon />}
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                sx={{ 
                  my: 1, 
                  mx: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  textTransform: 'none'
                }}
                startIcon={<AppRegistrationIcon />}
              >
                Register
              </Button>
            </Box>
          )}

          {/* Mobile menu button */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              {pages.map((page) => (
                <MenuItem 
                  key={page.name} 
                  component={Link} 
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  {page.icon}
                  <Typography textAlign="center" sx={{ ml: 1 }}>{page.name}</Typography>
                </MenuItem>
              ))}
              <Divider />
              {token ? (
                [
                  <MenuItem key="profile" component={Link} to="/profile" onClick={handleCloseNavMenu}>
                    <PersonIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Profile</Typography>
                  </MenuItem>,
                  <MenuItem key="settings" onClick={handleCloseNavMenu}>
                    <SettingsIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Settings</Typography>
                  </MenuItem>,
                  <MenuItem key="help" onClick={handleCloseNavMenu}>
                    <HelpIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Help</Typography>
                  </MenuItem>,
                  <Divider key="divider" />,
                  <MenuItem key="logout" onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Logout</Typography>
                  </MenuItem>
                ]
              ) : (
                [
                  <MenuItem key="login" component={Link} to="/login" onClick={handleCloseNavMenu}>
                    <LoginIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Login</Typography>
                  </MenuItem>,
                  <MenuItem key="register" component={Link} to="/register" onClick={handleCloseNavMenu}>
                    <AppRegistrationIcon sx={{ mr: 1 }} />
                    <Typography textAlign="center">Register</Typography>
                  </MenuItem>
                ]
              )}
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
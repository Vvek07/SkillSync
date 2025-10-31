import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Snackbar,
  Grid,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Tooltip
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Save as SaveIcon,
  TrendingUp as TrendingUpIcon,
  Add as AddIcon,
  Remove as RemoveIcon
} from '@mui/icons-material';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    skills: [],
    education: '',
    experience: '',
    targetRole: '',
    preferredLocation: ''
  });
  const [skillsInput, setSkillsInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [skillLevels, setSkillLevels] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/users/profile');
      console.log('Profile response:', response.data);
      
      // Ensure skills is always an array
      const profileData = {
        ...response.data,
        skills: Array.isArray(response.data.skills) ? response.data.skills : []
      };
      
      setProfile(profileData);
      setSkillsInput(profileData.skills.join(', '));
      
      // Initialize skill levels (mock data for now)
      const levels = {};
      profileData.skills.forEach((skill, index) => {
        levels[skill] = 50 + (index * 10) % 50; // Mock proficiency levels
      });
      setSkillLevels(levels);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      showSnackbar('Error fetching profile', 'error');
      setLoading(false);
    }
  };

  const handleSkillsChange = (e) => {
    setSkillsInput(e.target.value);
  };

  const handleSkillsBlur = () => {
    const skillsArray = skillsInput.split(',').map(skill => skill.trim()).filter(skill => skill !== '');
    setProfile({ ...profile, skills: skillsArray });
    
    // Update skill levels
    const levels = { ...skillLevels };
    skillsArray.forEach(skill => {
      if (!levels[skill]) {
        levels[skill] = 50; // Default level
      }
    });
    setSkillLevels(levels);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSkillLevelChange = (skill, value) => {
    setSkillLevels({ ...skillLevels, [skill]: value });
  };

  const addSkill = () => {
    const newSkill = prompt('Enter a new skill:');
    if (newSkill && newSkill.trim() !== '') {
      const newSkills = [...profile.skills, newSkill.trim()];
      setProfile({ ...profile, skills: newSkills });
      setSkillsInput(newSkills.join(', '));
      setSkillLevels({ ...skillLevels, [newSkill.trim()]: 50 });
    }
  };

  const removeSkill = (skillToRemove) => {
    const newSkills = profile.skills.filter(skill => skill !== skillToRemove);
    setProfile({ ...profile, skills: newSkills });
    setSkillsInput(newSkills.join(', '));
    
    // Remove skill level
    const levels = { ...skillLevels };
    delete levels[skillToRemove];
    setSkillLevels(levels);
  };

  const showSnackbar = (message, severity) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('/api/users/profile', profile);
      showSnackbar('Profile updated successfully!', 'success');
    } catch (error) {
      showSnackbar('Error updating profile', 'error');
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !profile.name) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress sx={{ mb: 2 }} />
          <Typography>Loading your profile...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 56, height: 56 }}>
            <PersonIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Box>
            <Typography variant="h4" component="h1">
              {profile.name || 'Your Profile'}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Manage your personal information and career preferences
            </Typography>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Form */}
        <Grid item xs={12} md={8}>
          <Card variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, p: 2, bgcolor: 'primary.light', borderRadius: 1 }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <PersonIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" component="h2">
                    Personal Information
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Update your personal and professional details
                  </Typography>
                </Box>
              </Box>

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="name"
                      value={profile.name || ''}
                      onChange={handleChange}
                      InputProps={{
                        startAdornment: (
                          <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={profile.email || ''}
                      onChange={handleChange}
                      InputProps={{
                        startAdornment: (
                          <EmailIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Target Role"
                      name="targetRole"
                      value={profile.targetRole || ''}
                      onChange={handleChange}
                      placeholder="e.g., Full Stack Developer"
                      InputProps={{
                        startAdornment: (
                          <WorkIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Preferred Location"
                      name="preferredLocation"
                      value={profile.preferredLocation || ''}
                      onChange={handleChange}
                      placeholder="e.g., San Francisco, CA"
                      InputProps={{
                        startAdornment: (
                          <WorkIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Education"
                      name="education"
                      value={profile.education || ''}
                      onChange={handleChange}
                      multiline
                      rows={3}
                      placeholder="e.g., B.Tech in Computer Science from XYZ University"
                      InputProps={{
                        startAdornment: (
                          <SchoolIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <InputLabel>Experience Level</InputLabel>
                      <Select
                        name="experience"
                        value={profile.experience || ''}
                        onChange={handleChange}
                        label="Experience Level"
                      >
                        <MenuItem value="Beginner">Beginner (0-2 years)</MenuItem>
                        <MenuItem value="Intermediate">Intermediate (2-5 years)</MenuItem>
                        <MenuItem value="Advanced">Advanced (5-10 years)</MenuItem>
                        <MenuItem value="Expert">Expert (10+ years)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" component="h3">
                        Skills
                      </Typography>
                      <Button 
                        variant="outlined" 
                        startIcon={<AddIcon />} 
                        onClick={addSkill}
                        size="small"
                      >
                        Add Skill
                      </Button>
                    </Box>
                    <TextField
                      fullWidth
                      label="Skills (comma separated)"
                      name="skills"
                      value={skillsInput}
                      onChange={handleSkillsChange}
                      onBlur={handleSkillsBlur}
                      helperText="Enter your skills separated by commas"
                      InputProps={{
                        startAdornment: (
                          <TrendingUpIcon sx={{ mr: 1, color: 'text.secondary' }} />
                        ),
                      }}
                      sx={{ mb: 2 }}
                    />
                    
                    {/* Skill Levels Visualization */}
                    {profile.skills && profile.skills.length > 0 && (
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="subtitle1" gutterBottom>
                          Skill Proficiency Levels
                        </Typography>
                        <Grid container spacing={2}>
                          {profile.skills.map((skill, index) => (
                            <Grid item xs={12} sm={6} key={index}>
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <Typography variant="body2" sx={{ minWidth: 120, mr: 2 }}>
                                  {skill}
                                </Typography>
                                <Tooltip title={`${skillLevels[skill] || 0}% proficiency`}>
                                  <Slider
                                    value={skillLevels[skill] || 0}
                                    onChange={(e, value) => handleSkillLevelChange(skill, value)}
                                    valueLabelDisplay="auto"
                                    step={5}
                                    marks
                                    min={0}
                                    max={100}
                                    sx={{ flexGrow: 1 }}
                                  />
                                </Tooltip>
                                <Chip 
                                  label={`${skillLevels[skill] || 0}%`} 
                                  size="small" 
                                  sx={{ ml: 2 }} 
                                />
                                <Button 
                                  size="small" 
                                  onClick={() => removeSkill(skill)}
                                  sx={{ ml: 1 }}
                                >
                                  <RemoveIcon fontSize="small" />
                                </Button>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
                        disabled={loading}
                      >
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Profile Summary Sidebar */}
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                  <TrendingUpIcon />
                </Avatar>
                <Typography variant="h6" component="h2">
                  Profile Strength
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Complete your profile to get better recommendations
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CircularProgress 
                  variant="determinate" 
                  value={85} 
                  size={60} 
                  thickness={4} 
                  sx={{ mr: 2 }}
                />
                <Box>
                  <Typography variant="h5" component="div">
                    85%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Complete
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'info.main', mr: 2 }}>
                  <WorkIcon />
                </Avatar>
                <Typography variant="h6" component="h2">
                  Career Insights
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Based on your profile information
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Top Matching Roles:
                </Typography>
                <Chip label="Full Stack Developer" size="small" sx={{ m: 0.5 }} />
                <Chip label="Software Engineer" size="small" sx={{ m: 0.5 }} />
                <Chip label="DevOps Engineer" size="small" sx={{ m: 0.5 }} />
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Suggested Skills:
                </Typography>
                <Chip label="AWS" size="small" color="primary" variant="outlined" sx={{ m: 0.5 }} />
                <Chip label="Docker" size="small" color="primary" variant="outlined" sx={{ m: 0.5 }} />
                <Chip label="Kubernetes" size="small" color="primary" variant="outlined" sx={{ m: 0.5 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbarSeverity} 
          sx={{ width: '100%' }}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Profile;
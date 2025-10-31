import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Chip,
  Button,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Paper,
  LinearProgress
} from '@mui/material';
import {
  Assessment as AssessmentIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  EmojiEvents as EmojiEventsIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Star as StarIcon,
  History as HistoryIcon,
  Person as PersonIcon,
  Lightbulb as LightbulbIcon,
  Verified as VerifiedIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [chartData, setChartData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    profileCompletion: 85,
    skillsMastered: 12,
    coursesCompleted: 5,
    jobMatches: 3
  });

  useEffect(() => {
    generateChartData();
    loadRecommendations();
    loadRecentActivity();
    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const loadRecommendations = () => {
    // Mock data for demonstration
    setRecommendations([
      {
        id: 1,
        type: 'job',
        title: 'Senior Full Stack Developer',
        company: 'Tech Innovations Inc.',
        location: 'San Francisco, CA',
        match: 92,
        salary: '$120,000 - $150,000',
        posted: '2 days ago'
      },
      {
        id: 2,
        type: 'course',
        title: 'AWS Certified Solutions Architect',
        provider: 'Amazon Web Services',
        duration: '40 hours',
        rating: 4.8,
        progress: 65
      },
      {
        id: 3,
        type: 'skill',
        title: 'Kubernetes',
        level: 'Intermediate',
        demand: 'High',
        projects: 12
      }
    ]);
  };

  const loadRecentActivity = () => {
    // Mock data for demonstration
    setRecentActivity([
      {
        id: 1,
        type: 'profile',
        title: 'Profile updated',
        description: 'You updated your skills and experience',
        time: '2 hours ago',
        icon: <PersonIcon />
      },
      {
        id: 2,
        type: 'recommendation',
        title: 'New recommendations generated',
        description: 'AI generated new career recommendations for you',
        time: '1 day ago',
        icon: <LightbulbIcon />
      },
      {
        id: 3,
        type: 'completion',
        title: 'Course completed',
        description: 'You completed "React Fundamentals" course',
        time: '3 days ago',
        icon: <CheckCircleIcon />
      },
      {
        id: 4,
        type: 'achievement',
        title: 'Skill milestone reached',
        description: 'You achieved proficiency in React',
        time: '1 week ago',
        icon: <EmojiEventsIcon />
      }
    ]);
  };

  const generateChartData = () => {
    // Mock data for demonstration
    const data = {
      labels: ['Java', 'React', 'MongoDB', 'Python', 'AWS', 'Docker', 'Kubernetes'],
      datasets: [
        {
          label: 'Your Proficiency',
          data: [85, 75, 70, 60, 45, 55, 50],
          backgroundColor: 'rgba(33, 150, 243, 0.7)',
          borderColor: 'rgba(33, 150, 243, 1)',
          borderWidth: 2,
          borderRadius: 6,
        },
        {
          label: 'Industry Benchmark',
          data: [80, 85, 75, 70, 65, 60, 55],
          backgroundColor: 'rgba(76, 175, 80, 0.7)',
          borderColor: 'rgba(76, 175, 80, 1)',
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: {
              size: 14,
            },
          },
        },
        title: {
          display: true,
          text: 'Skill Proficiency vs Industry Benchmark',
          font: {
            size: 18,
            weight: 'bold',
          },
          color: '#2c3e50',
          padding: {
            top: 10,
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          titleColor: '#2c3e50',
          bodyColor: '#34495e',
          borderColor: '#ecf0f1',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
          },
          ticks: {
            color: '#7f8c8d',
            callback: function(value) {
              return value + '%';
            }
          },
        },
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: '#7f8c8d',
          },
        },
      },
      animation: {
        duration: 2000,
        easing: 'easeOutQuart'
      }
    };

    setChartData({ data, options });
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'profile': return 'primary';
      case 'recommendation': return 'secondary';
      case 'completion': return 'success';
      case 'achievement': return 'warning';
      default: return 'default';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'profile': return <PersonIcon />;
      case 'recommendation': return <LightbulbIcon />;
      case 'completion': return <CheckCircleIcon />;
      case 'achievement': return <EmojiEventsIcon />;
      default: return <StarIcon />;
    }
  };

  const getTypeIcon = (type) => {
    const color = getIconColor(type);
    return (
      <Avatar sx={{ bgcolor: `${color}.main`, width: 40, height: 40 }}>
        {getIcon(type)}
      </Avatar>
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'success';
      case 'intermediate': return 'warning';
      case 'advanced': return 'error';
      default: return 'default';
    }
  };

  const getImportanceColor = (importance) => {
    switch (importance.toLowerCase()) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome back!
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Here's what's happening with your career development today
        </Typography>
      </Box>

      {/* User Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {userStats.profileCompletion}%
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Profile Complete
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={userStats.profileCompletion} 
                sx={{ height: 8, borderRadius: 4 }} 
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                  <TrendingUpIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {userStats.skillsMastered}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Skills Mastered
              </Typography>
              <Button size="small" variant="contained" endIcon={<ArrowForwardIcon />}>
                View Skills
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                  <SchoolIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {userStats.coursesCompleted}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Courses Completed
              </Typography>
              <Button size="small" variant="contained" endIcon={<ArrowForwardIcon />}>
                Continue Learning
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'info.main', width: 56, height: 56 }}>
                  <WorkIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {userStats.jobMatches}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Job Matches
              </Typography>
              <Button size="small" variant="contained" endIcon={<ArrowForwardIcon />}>
                View Jobs
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Skill Proficiency Chart */}
        <Grid item xs={12} md={8}>
          <Card variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AssessmentIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" component="h2">
                  Skill Proficiency vs Industry Benchmark
                </Typography>
              </Box>
              <Box sx={{ height: 400 }}>
                {chartData && (
                  <Bar data={chartData.data} options={chartData.options} />
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={4}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Paper 
                sx={{ 
                  p: 2, 
                  bgcolor: 'primary.main', 
                  color: 'primary.contrastText',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Avatar sx={{ bgcolor: 'primary.dark', mr: 2 }}>
                  <SchoolIcon />
                </Avatar>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Courses Completed
                  </Typography>
                  <Typography variant="h4" component="div">
                    12
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper 
                sx={{ 
                  p: 2, 
                  bgcolor: 'success.main', 
                  color: 'success.contrastText',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Avatar sx={{ bgcolor: 'success.dark', mr: 2 }}>
                  <WorkIcon />
                </Avatar>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Job Matches
                  </Typography>
                  <Typography variant="h4" component="div">
                    24
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper 
                sx={{ 
                  p: 2, 
                  bgcolor: 'secondary.main', 
                  color: 'secondary.contrastText',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Avatar sx={{ bgcolor: 'secondary.dark', mr: 2 }}>
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Skills Mastered
                  </Typography>
                  <Typography variant="h4" component="div">
                    18
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Recommendations and Recent Activity */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <StarIcon sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="h6" component="h2">
                  Top Recommendations
                </Typography>
              </Box>
              <List>
                {recommendations.map((rec) => (
                  <React.Fragment key={rec.id}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        {rec.type === 'job' && <Avatar sx={{ bgcolor: 'info.main' }}><WorkIcon /></Avatar>}
                        {rec.type === 'course' && <Avatar sx={{ bgcolor: 'success.main' }}><SchoolIcon /></Avatar>}
                        {rec.type === 'skill' && <Avatar sx={{ bgcolor: 'secondary.main' }}><TrendingUpIcon /></Avatar>}
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <React.Fragment>
                            <Typography
                              component="span"
                              variant="body1"
                              color="text.primary"
                            >
                              {rec.title}
                            </Typography>
                          </React.Fragment>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              {rec.type === 'job' && `${rec.company} • ${rec.location} • ${rec.salary}`}
                              {rec.type === 'course' && `${rec.provider} • ${rec.duration}`}
                              {rec.type === 'skill' && `Level: ${rec.level} • Demand: ${rec.demand}`}
                            </Typography>
                            <br />
                            {rec.type === 'job' && (
                              <Chip 
                                label={`${rec.match}% match`} 
                                size="small" 
                                color="success" 
                                variant="outlined" 
                                sx={{ mt: 1 }}
                              />
                            )}
                            {rec.type === 'course' && (
                              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                <Typography variant="body2" sx={{ mr: 1 }}>
                                  {rec.progress}% complete
                                </Typography>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={rec.progress} 
                                  sx={{ flexGrow: 1, height: 6, borderRadius: 3 }} 
                                />
                              </Box>
                            )}
                            {rec.type === 'skill' && (
                              <Chip 
                                label={`${rec.projects} projects`} 
                                size="small" 
                                color="info" 
                                variant="outlined" 
                                sx={{ mt: 1 }}
                              />
                            )}
                          </React.Fragment>
                        }
                      />
                    </ListItem>
                    {rec.id < recommendations.length && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <HistoryIcon sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6" component="h2">
                  Recent Activity
                </Typography>
              </Box>
              <List>
                {recentActivity.map((activity) => (
                  <React.Fragment key={activity.id}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: `${getIconColor(activity.type)}.main` }}>
                          {activity.icon}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <React.Fragment>
                            <Typography
                              component="span"
                              variant="body1"
                              color="text.primary"
                            >
                              {activity.title}
                            </Typography>
                          </React.Fragment>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              {activity.description}
                            </Typography>
                            <br />
                            <Typography variant="caption" color="text.secondary">
                              {activity.time}
                            </Typography>
                          </React.Fragment>
                        }
                      />
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Chip,
  Grid,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Paper,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress,
  Tooltip
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  TrendingUp as TrendingUpIcon,
  EmojiEvents as EmojiEventsIcon,
  Psychology as PsychologyIcon,
  AutoStories as AutoStoriesIcon,
  Verified as VerifiedIcon,
  ExpandMore as ExpandMoreIcon,
  Star as StarIcon,
  AttachMoney as AttachMoneyIcon,
  AccessTime as AccessTimeIcon
} from '@mui/icons-material';

const Recommendations = () => {
  const [profile, setProfile] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/users/profile');
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const generateRecommendations = async () => {
    if (!profile.skills || profile.skills.length === 0) {
      alert('Please complete your profile with skills to get recommendations');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/recommendations', {
        skills: profile.skills,
        experience: profile.experience || 'Intermediate'
      });
      
      // In a real app, we would get the actual recommendations from the response
      // For now, we'll use mock data
      const mockRecommendations = {
        jobRoles: [
          {
            title: "Senior Full Stack Developer",
            match: 92,
            salary: "$120,000 - $150,000",
            growth: "13% (Much faster than average)",
            company: "Tech Innovations Inc.",
            location: "San Francisco, CA",
            posted: "2 days ago",
            description: "We are looking for an experienced Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies."
          },
          {
            title: "Software Engineer",
            match: 88,
            salary: "$100,000 - $130,000",
            growth: "11% (Much faster than average)",
            company: "Innovate Solutions",
            location: "New York, NY",
            posted: "1 week ago",
            description: "Join our engineering team to build scalable software solutions for enterprise clients."
          },
          {
            title: "DevOps Engineer",
            match: 85,
            salary: "$130,000 - $160,000",
            growth: "15% (Much faster than average)",
            company: "Cloud Systems Ltd",
            location: "Austin, TX",
            posted: "3 days ago",
            description: "Help us build and maintain our cloud infrastructure and deployment pipelines."
          },
          {
            title: "Cloud Architect",
            match: 82,
            salary: "$150,000 - $200,000",
            growth: "12% (Much faster than average)",
            company: "Enterprise Cloud Co",
            location: "Seattle, WA",
            posted: "5 days ago",
            description: "Design and implement cloud solutions for our enterprise clients."
          },
          {
            title: "Data Engineer",
            match: 78,
            salary: "$120,000 - $170,000",
            growth: "14% (Much faster than average)",
            company: "Data Insights Corp",
            location: "Boston, MA",
            posted: "1 day ago",
            description: "Build data pipelines and infrastructure to support our analytics team."
          }
        ],
        missingSkills: [
          {
            name: "AWS Cloud",
            importance: "High",
            demand: 95,
            difficulty: "Intermediate",
            description: "Amazon Web Services is the most widely used cloud platform in the industry."
          },
          {
            name: "Docker",
            importance: "High",
            demand: 92,
            difficulty: "Beginner",
            description: "Containerization technology for consistent application deployment."
          },
          {
            name: "Kubernetes",
            importance: "High",
            demand: 88,
            difficulty: "Advanced",
            description: "Container orchestration platform for managing containerized applications at scale."
          },
          {
            name: "Python",
            importance: "Medium",
            demand: 85,
            difficulty: "Beginner",
            description: "Versatile programming language used in web development, data science, and automation."
          },
          {
            name: "Machine Learning",
            importance: "Medium",
            demand: 82,
            difficulty: "Advanced",
            description: "AI technology for building predictive models and data analysis."
          }
        ],
        learningPaths: [
          {
            skill: "AWS Cloud",
            description: "Learn AWS fundamentals through hands-on labs and certification courses.",
            resources: [
              {
                name: "AWS Training and Certification",
                url: "https://aws.amazon.com/training/",
                type: "Official"
              },
              {
                name: "A Cloud Guru",
                url: "https://acloudguru.com/",
                type: "Course Platform"
              }
            ],
            durationInHours: 40,
            difficulty: "Intermediate",
            certification: "AWS Certified Solutions Architect",
            progress: 0
          },
          {
            skill: "Docker",
            description: "Master containerization with Docker through practical projects.",
            resources: [
              {
                name: "Docker Labs",
                url: "https://dockerlabs.collabnix.com/",
                type: "Hands-on Labs"
              },
              {
                name: "Docker Get Started",
                url: "https://docs.docker.com/get-started/",
                type: "Documentation"
              }
            ],
            durationInHours: 20,
            difficulty: "Beginner",
            certification: "Docker Certified Associate",
            progress: 65
          },
          {
            skill: "Kubernetes",
            description: "Learn Kubernetes orchestration for containerized applications.",
            resources: [
              {
                name: "Kubernetes Tutorials",
                url: "https://kubernetes.io/docs/tutorials/",
                type: "Official Documentation"
              },
              {
                name: "Certified Kubernetes Administrator",
                url: "https://www.cncf.io/certification/cka/",
                type: "Certification"
              }
            ],
            durationInHours: 30,
            difficulty: "Advanced",
            certification: "Certified Kubernetes Administrator",
            progress: 30
          }
        ]
      };
      
      setRecommendations([mockRecommendations]);
    } catch (error) {
      console.error('Error generating recommendations:', error);
    } finally {
      setLoading(false);
    }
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

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 56, height: 56 }}>
            <LightbulbIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Box>
            <Typography variant="h4" component="h1">
              AI Recommendations
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Personalized career and skill recommendations powered by AI
            </Typography>
          </Box>
        </Box>
      </Box>

      <Card variant="outlined" sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PsychologyIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" component="h2">
                  Generate Personalized Recommendations
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Based on your skills and experience, we'll provide tailored career recommendations
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} /> : <LightbulbIcon />}
              onClick={generateRecommendations}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate Recommendations'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {recommendations.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
            <Tab label="Job Roles" icon={<WorkIcon />} iconPosition="start" />
            <Tab label="Skills to Develop" icon={<TrendingUpIcon />} iconPosition="start" />
            <Tab label="Learning Paths" icon={<SchoolIcon />} iconPosition="start" />
          </Tabs>
        </Box>
      )}

      {recommendations.length > 0 && (
        <Box>
          {/* Job Role Recommendations */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              {recommendations[0].jobRoles.map((job, index) => (
                <Grid item xs={12} key={index}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Avatar sx={{ bgcolor: 'info.main', mr: 2 }}>
                              <WorkIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" component="h3">
                                {job.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {job.company} • {job.location}
                              </Typography>
                            </Box>
                          </Box>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                            <Chip 
                              label={`${job.match}% match`} 
                              color="success" 
                              size="small" 
                              icon={<StarIcon />}
                            />
                            <Chip 
                              label={job.salary} 
                              color="primary" 
                              size="small" 
                              icon={<AttachMoneyIcon />}
                            />
                            <Chip 
                              label={job.growth} 
                              color="secondary" 
                              size="small" 
                              icon={<TrendingUpIcon />}
                            />
                            <Chip 
                              label={`Posted ${job.posted}`} 
                              size="small" 
                              icon={<AccessTimeIcon />}
                            />
                          </Box>
                        </Box>
                        <Button variant="contained" size="small">
                          Apply Now
                        </Button>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {job.description}
                      </Typography>
                      <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography>View Details</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2">
                            This position requires a strong background in full-stack development with experience in modern web technologies. 
                            You should be comfortable working in agile environments and have a passion for building scalable applications.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Missing Skills */}
          {activeTab === 1 && (
            <Grid container spacing={3}>
              {recommendations[0].missingSkills.map((skill, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" component="h3" gutterBottom>
                            {skill.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {skill.description}
                          </Typography>
                        </Box>
                        <Chip 
                          label={skill.importance} 
                          color={getImportanceColor(skill.importance)} 
                          size="small" 
                        />
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Industry Demand: {skill.demand}%
                        </Typography>
                        <Chip 
                          label={skill.difficulty} 
                          color={getDifficultyColor(skill.difficulty)} 
                          size="small" 
                          variant="outlined" 
                        />
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={skill.demand} 
                        sx={{ mb: 2, height: 8, borderRadius: 4 }} 
                      />
                      <Button size="small" variant="contained" fullWidth>
                        Start Learning
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Learning Paths */}
          {activeTab === 2 && (
            <Grid container spacing={3}>
              {recommendations[0].learningPaths.map((path, index) => (
                <Grid item xs={12} key={index}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                              <AutoStoriesIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" component="h3">
                                {path.skill}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {path.certification}
                              </Typography>
                            </Box>
                          </Box>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                            <Chip 
                              label={`${path.durationInHours} hours`} 
                              color="primary" 
                              size="small" 
                              icon={<AccessTimeIcon />}
                            />
                            <Chip 
                              label={path.difficulty} 
                              color={getDifficultyColor(path.difficulty)} 
                              size="small" 
                            />
                          </Box>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h6" component="div">
                            {path.progress}%
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Completed
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {path.description}
                      </Typography>
                      
                      {path.progress > 0 && (
                        <Box sx={{ mb: 2 }}>
                          <LinearProgress 
                            variant="determinate" 
                            value={path.progress} 
                            sx={{ height: 8, borderRadius: 4 }} 
                          />
                        </Box>
                      )}
                      
                      <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography>Learning Resources ({path.resources.length})</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <List dense>
                            {path.resources.map((resource, resIndex) => (
                              <ListItem key={resIndex} sx={{ py: 0.5 }}>
                                <VerifiedIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                                <ListItemText
                                  primary={
                                    <a 
                                      href={resource.url} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      style={{ color: 'primary.main', textDecoration: 'none' }}
                                    >
                                      {resource.name}
                                    </a>
                                  }
                                  secondary={
                                    <Typography variant="caption" color="text.secondary" component="div">
                                      {resource.type}
                                    </Typography>
                                  }
                                />
                              </ListItem>
                            ))}
                          </List>
                        </AccordionDetails>
                      </Accordion>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button 
                          variant="contained" 
                          size="small"
                          disabled={path.progress === 100}
                        >
                          {path.progress === 0 ? 'Start Learning' : path.progress === 100 ? 'Completed' : 'Continue'}
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      )}
    </Container>
  );
};

export default Recommendations;
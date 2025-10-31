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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  IconButton,
  Tabs,
  Tab,
  LinearProgress
} from '@mui/material';
import {
  AdminPanelSettings as AdminPanelSettingsIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  Lightbulb as LightbulbIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon
} from '@mui/icons-material';

const Admin = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: '',
    skills: '',
    description: ''
  });
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalUsers: 0,
    activeRecommendations: 0,
    avgMatchScore: 0
  });
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetchJobs();
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Mock stats data
    setStats({
      totalJobs: 24,
      totalUsers: 142,
      activeRecommendations: 89,
      avgMatchScore: 78
    });
  };

  const fetchJobs = async () => {
    try {
      // In a real implementation, you would make an API call here
      // const response = await axios.get('/api/admin/jobs');
      const mockJobs = [
        {
          id: '1',
          title: 'Frontend Developer',
          skills: ['React', 'JavaScript', 'CSS', 'HTML'],
          description: 'Develop user-facing features using React and modern web technologies',
          applications: 12,
          matchRate: 85
        },
        {
          id: '2',
          title: 'Backend Developer',
          skills: ['Java', 'Spring Boot', 'MongoDB'],
          description: 'Develop server-side applications and REST APIs',
          applications: 8,
          matchRate: 78
        },
        {
          id: '3',
          title: 'DevOps Engineer',
          skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
          description: 'Manage infrastructure and deployment pipelines',
          applications: 5,
          matchRate: 92
        },
        {
          id: '4',
          title: 'Data Scientist',
          skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
          description: 'Analyze data and build predictive models',
          applications: 7,
          matchRate: 88
        },
        {
          id: '5',
          title: 'Cloud Architect',
          skills: ['AWS', 'Azure', 'GCP', 'Infrastructure'],
          description: 'Design and implement cloud solutions',
          applications: 3,
          matchRate: 95
        }
      ];
      setJobs(mockJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setJobForm({ ...jobForm, [name]: value });
  };

  const handleSkillsChange = (e) => {
    setJobForm({ ...jobForm, skills: e.target.value });
  };

  const handleSkillsBlur = () => {
    const skillsArray = jobForm.skills.split(',').map(skill => skill.trim()).filter(skill => skill !== '');
    setJobForm({ ...jobForm, skills: skillsArray.join(', ') });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const jobData = {
        ...jobForm,
        skills: jobForm.skills.split(',').map(skill => skill.trim()).filter(skill => skill !== '')
      };

      if (editingJob) {
        // Update existing job
        // In a real implementation, you would make an API call here
        const updatedJobs = jobs.map(job => 
          job.id === editingJob.id ? { ...job, ...jobData } : job
        );
        setJobs(updatedJobs);
      } else {
        // Create new job
        // In a real implementation, you would make an API call here
        const newJob = {
          id: String(jobs.length + 1),
          ...jobData,
          applications: 0,
          matchRate: 0
        };
        setJobs([...jobs, newJob]);
      }

      // Reset form and close modal
      setJobForm({ title: '', skills: '', description: '' });
      setEditingJob(null);
      setOpenModal(false);
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      skills: job.skills.join(', '),
      description: job.description
    });
    setOpenModal(true);
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job template?')) {
      try {
        // In a real implementation, you would make an API call here
        const updatedJobs = jobs.filter(job => job.id !== jobId);
        setJobs(updatedJobs);
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  };

  const openModalHandler = () => {
    setEditingJob(null);
    setJobForm({ title: '', skills: '', description: '' });
    setOpenModal(true);
  };

  const closeModalHandler = () => {
    setOpenModal(false);
    setEditingJob(null);
    setJobForm({ title: '', skills: '', description: '' });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 56, height: 56 }}>
            <AdminPanelSettingsIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Box>
            <Typography variant="h4" component="h1">
              Admin Dashboard
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Manage job templates and platform analytics
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Admin Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                  <WorkIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {stats.totalJobs}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Job Templates
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                  <PeopleIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {stats.totalUsers}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Registered Users
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                  <LightbulbIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {stats.activeRecommendations}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active Recommendations
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined">
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                <Avatar sx={{ bgcolor: 'info.main', width: 56, height: 56 }}>
                  <TrendingUpIcon sx={{ fontSize: 32 }} />
                </Avatar>
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {stats.avgMatchScore}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Match Score
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs for different admin sections */}
      <Box sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          <Tab label="Job Templates" icon={<WorkIcon />} iconPosition="start" />
          <Tab label="User Management" icon={<PeopleIcon />} iconPosition="start" />
          <Tab label="Analytics" icon={<AssessmentIcon />} iconPosition="start" />
        </Tabs>
      </Box>

      {/* Job Templates Section */}
      {activeTab === 0 && (
        <Card variant="outlined">
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" component="h2">
                Job Templates
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={openModalHandler}
              >
                Add New Job
              </Button>
            </Box>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Title</TableCell>
                      <TableCell>Required Skills</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell align="center">Applications</TableCell>
                      <TableCell align="center">Match Rate</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {jobs.map((job) => (
                      <TableRow key={job.id} hover>
                        <TableCell component="th" scope="row">
                          <Typography variant="subtitle2">{job.title}</Typography>
                        </TableCell>
                        <TableCell>
                          {job.skills.map((skill, index) => (
                            <Chip 
                              key={index} 
                              label={skill} 
                              size="small" 
                              sx={{ mr: 0.5, mb: 0.5 }} 
                            />
                          ))}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {job.description}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2">{job.applications}</Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ mr: 1 }}>{job.matchRate}%</Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={job.matchRate} 
                              sx={{ width: 80, height: 6, borderRadius: 3 }} 
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <IconButton onClick={() => handleEdit(job)} size="small">
                            <EditIcon />
                          </IconButton>
                          <IconButton onClick={() => handleDelete(job.id)} size="small" color="error">
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      )}

      {/* User Management Section */}
      {activeTab === 1 && (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" component="h2" gutterBottom>
              User Management
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Manage user accounts and permissions
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <Typography>User management features would be implemented here</Typography>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Analytics Section */}
      {activeTab === 2 && (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" component="h2" gutterBottom>
              Platform Analytics
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              View platform usage statistics and insights
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <Typography>Analytics dashboard would be implemented here</Typography>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Job Template Modal */}
      <Dialog open={openModal} onClose={closeModalHandler} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingJob ? 'Edit Job Template' : 'Add New Job Template'}
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {editingJob 
              ? 'Edit the details of the job template below.' 
              : 'Enter the details for the new job template below.'}
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            name="title"
            label="Job Title"
            type="text"
            fullWidth
            variant="outlined"
            value={jobForm.title}
            onChange={handleInputChange}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            name="skills"
            label="Required Skills (comma separated)"
            type="text"
            fullWidth
            variant="outlined"
            value={jobForm.skills}
            onChange={handleSkillsChange}
            onBlur={handleSkillsBlur}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            name="description"
            label="Job Description"
            type="text"
            fullWidth
            variant="outlined"
            multiline
            rows={4}
            value={jobForm.description}
            onChange={handleInputChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeModalHandler}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" startIcon={<SaveIcon />}>
            {editingJob ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Admin;
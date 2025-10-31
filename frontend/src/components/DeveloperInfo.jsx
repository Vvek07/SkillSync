import React from 'react';
import { Box, Typography, Link as MuiLink } from '@mui/material';
import { Email as EmailIcon, LinkedIn as LinkedInIcon, GitHub as GitHubIcon, Twitter as TwitterIcon } from '@mui/icons-material';

const DeveloperInfo = () => {
  // TODO: Update these with your actual information
  const developerName = "Vivek Ajay Patil";
  const email = "vivekpatil9944@gmail.com";
  const linkedin = "https://www.linkedin.com/in/vvek07";
  const github = "https://github.com/Vvek07";
  const twitter = "https://mobile.x.com/vivekpatil011";

  return (
    <Box sx={{ py: 3, px: 2 }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' }, 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        gap: 2 
      }}>
        <Box>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} SkillSync. All rights reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Developed by {developerName}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <MuiLink href={`mailto:${email}`} color="inherit" underline="none">
            <EmailIcon />
          </MuiLink>
          <MuiLink href={linkedin} target="_blank" color="inherit" underline="none">
            <LinkedInIcon />
          </MuiLink>
          <MuiLink href={github} target="_blank" color="inherit" underline="none">
            <GitHubIcon />
          </MuiLink>
          <MuiLink href={twitter} target="_blank" color="inherit" underline="none">
            <TwitterIcon />
          </MuiLink>
        </Box>
      </Box>
    </Box>
  );
};

export default DeveloperInfo;
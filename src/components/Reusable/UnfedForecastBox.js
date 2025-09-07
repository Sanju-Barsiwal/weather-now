// UnfedForecastBox.js - Create this file at src/components/Reusable/UnfedForecastBox.js
import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { getWeekDays } from '../../utilities/DatetimeUtils';

const UnfedForecastBox = ({ margin, flex }) => {
  const weekDays = getWeekDays();
  
  return (
    <Box 
      sx={{ 
        margin: margin || '16px', 
        flex: flex || '1',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: '20px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        backdropFilter: 'blur(10px)',
        minHeight: '200px'
      }}
    >
      <Typography 
        sx={{ 
          color: 'white', 
          textAlign: 'center', 
          marginBottom: '20px',
          fontFamily: 'Poppins',
          fontSize: '16px'
        }}
      >
        Loading forecast data...
      </Typography>
      
      <Grid container spacing={1} justifyContent="center">
        {weekDays.slice(0, 6).map((day, idx) => (
          <Grid key={idx} item xs={2}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '8px',
                color: 'rgba(255, 255, 255, 0.5)'
              }}
            >
              <Typography sx={{ fontSize: '12px', mb: 1 }}>
                {day}
              </Typography>
              <Box
                sx={{
                  width: '24px',
                  height: '24px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                  mb: 1
                }}
              />
              <Typography sx={{ fontSize: '10px' }}>--°C</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UnfedForecastBox;
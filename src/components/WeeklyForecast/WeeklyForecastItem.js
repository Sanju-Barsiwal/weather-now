// WeeklyForecastItem.js - Complete Replacement
import React from 'react';
import { Box, Grid, SvgIcon, Typography } from '@mui/material';
import AirIcon from '@mui/icons-material/Air';
import FilterDramaIcon from '@mui/icons-material/FilterDrama';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import { ReactComponent as HumidityIcon } from '../../assets/humidity.svg';

// Individual metric item component (your existing component logic)
const MetricItem = ({ value, type }) => {
  let iconContent;

  if (type === 'temperature')
    iconContent = (
      <ThermostatIcon
        sx={{ fontSize: { xs: '15px', sm: '16px', md: '18px' } }}
      />
    );
  else if (type === 'wind')
    iconContent = (
      <AirIcon sx={{ fontSize: { xs: '15px', sm: '16px', md: '18px' } }} />
    );
  else if (type === 'clouds')
    iconContent = (
      <FilterDramaIcon
        sx={{ fontSize: { xs: '15px', sm: '16px', md: '18px' } }}
      />
    );
  else if (type === 'humidity')
    iconContent = (
      <SvgIcon
        component={HumidityIcon}
        inheritViewBox
        sx={{
          fontSize: { xs: '15px', sm: '16px', md: '18px' },
        }}
      />
    );

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '31px',
        color: 'rgba(255, 255, 255, .7)',
        gap: { xs: '3px', sm: '4px', md: '6px' },
        width: '100%',
      }}
    >
      {iconContent}
      <Typography
        variant="p"
        component="p"
        sx={{
          fontSize: { xs: '12px', sm: '13px' },
          fontWeight: { xs: '400', sm: '600' },
          color: 'white',
          fontFamily: 'Poppins',
          lineHeight: 1,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

// Main WeeklyForecastItem component for the weekly forecast
const WeeklyForecastItem = ({ 
  day, 
  src, 
  description, 
  temperature, 
  windSpeed, 
  cloudiness, 
  humidity 
}) => {
  console.log('WeeklyForecastItem props:', {
    day, src, description, temperature, windSpeed, cloudiness, humidity
  });

  return (
    <Grid
      container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingLeft: { xs: '12px', sm: '20px', md: '32px' },
        paddingRight: { xs: '12px', sm: '20px', md: '32px' },
      }}
    >
      {/* Day */}
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontWeight: { xs: '400', sm: '600' },
          fontSize: { xs: '12px', sm: '13px', md: '14px' },
          color: 'white',
          lineHeight: 1,
          height: '31px',
          alignItems: 'center',
          display: 'flex',
          textAlign: 'center',
        }}
      >
        {day}
      </Typography>

      {/* Weather Icon */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '31px',
          marginBottom: '8px',
        }}
      >
        <Box
          component="img"
          sx={{
            width: { xs: '24px', sm: '28px', md: '31px' },
            height: 'auto',
            marginRight: '4px',
          }}
          alt={description || "weather"}
          src={src}
        />
        <Typography
          variant="h4"
          component="h4"
          sx={{
            fontSize: { xs: '12px', md: '14px' },
            color: 'rgba(255,255,255, .8)',
            lineHeight: 1,
            fontFamily: 'Roboto Condensed',
          }}
        >
          {description}
        </Typography>
      </Box>

      {/* Temperature and Clouds */}
      <Grid
        container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MetricItem
          type="temperature"
          value={temperature !== undefined && temperature !== null ? `${temperature}°C` : 'N/A'}
        />
        <MetricItem
          type="clouds"
          value={cloudiness !== undefined && cloudiness !== null ? `${cloudiness}%` : 'N/A'}
        />
      </Grid>

      {/* Wind and Humidity */}
      <Grid
        container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MetricItem
          type="wind"
          value={windSpeed !== undefined && windSpeed !== null ? `${windSpeed} m/s` : 'N/A'}
        />
        <MetricItem
          type="humidity"
          value={humidity !== undefined && humidity !== null ? `${humidity}%` : 'N/A'}
        />
      </Grid>
    </Grid>
  );
};

export default WeeklyForecastItem;
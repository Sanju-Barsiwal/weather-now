import React, { useState } from 'react';
import { Box, Container, Grid, Link, SvgIcon, Typography } from '@mui/material';
import Search from './components/Search/Search';
import WeeklyForecast from './components/WeeklyForecast/WeeklyForecast';
import TodayWeather from './components/TodayWeather/TodayWeather';
import { fetchWeatherData } from './api/OpenWeatherService';
import { transformDateFormat } from './utilities/DatetimeUtils';
import UTCDatetime from './components/Reusable/UTCDatetime';
import LoadingBox from './components/Reusable/LoadingBox';
import { ReactComponent as SplashIcon } from './assets/splash-icon.svg';
import Logo from './assets/logo.png';
import ErrorBox from './components/Reusable/ErrorBox';
import { ALL_DESCRIPTIONS } from './utilities/DateConstants';
import GitHubIcon from '@mui/icons-material/GitHub';

// Import your existing utility functions with fallbacks
let getTodayForecastWeather, getWeekForecastWeather;

try {
  const DataUtils = require('./utilities/DataUtils');
  getTodayForecastWeather = DataUtils.getTodayForecastWeather;
  getWeekForecastWeather = DataUtils.getWeekForecastWeather;
} catch (error) {
  console.warn('Could not load DataUtils, using fallback functions');
  
  // Fallback functions
  getTodayForecastWeather = (weekForecastResponse, currentDate, dt_now) => {
    console.log('Using fallback getTodayForecastWeather');
    if (!weekForecastResponse || !weekForecastResponse.list) return [];
    return weekForecastResponse.list.filter(item => 
      item.dt_txt && item.dt_txt.startsWith(currentDate)
    ).slice(0, 8);
  };
  
  getWeekForecastWeather = (weekForecastResponse, ALL_DESCRIPTIONS) => {
    console.log('Using fallback getWeekForecastWeather');
    if (!weekForecastResponse || !weekForecastResponse.list) return [];
    return weekForecastResponse.list.filter((item, index) => index % 8 === 0).slice(0, 6);
  };
}

function App() {
  const [todayWeather, setTodayWeather] = useState(null);
  const [todayForecast, setTodayForecast] = useState([]);
  const [weekForecast, setWeekForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const searchChangeHandler = async (enteredData) => {
    console.log('=== Search Handler Started ===');
    console.log('Entered data:', enteredData);
    
    if (!enteredData) {
      console.log('No search data provided');
      return;
    }

    setIsLoading(true);
    setError(false);
    setErrorMessage('');

    try {
      let latitude, longitude, cityName;
      
      // Handle different data formats from the search component
      if (enteredData.coordinates) {
        latitude = enteredData.coordinates.lat;
        longitude = enteredData.coordinates.lon;
        cityName = enteredData.label || enteredData.cityName;
      } else if (enteredData.value) {
        const coords = enteredData.value.split(' ');
        latitude = parseFloat(coords[0]);
        longitude = parseFloat(coords[1]);
        cityName = enteredData.label;
      } else {
        throw new Error('Invalid search data format');
      }

      console.log(`Coordinates: ${latitude}, ${longitude}`);
      console.log(`City: ${cityName}`);

      if (isNaN(latitude) || isNaN(longitude)) {
        throw new Error('Invalid coordinates received');
      }

      console.log('Fetching weather data...');
      const weatherDataResponse = await fetchWeatherData(latitude, longitude);
      console.log('Raw weather response:', weatherDataResponse);

      // Check if we got an array with two elements [todayWeather, weekForecast]
      if (!Array.isArray(weatherDataResponse) || weatherDataResponse.length !== 2) {
        throw new Error('Unexpected weather data format received');
      }

      const [todayWeatherResponse, weekForecastResponse] = weatherDataResponse;
      
      console.log('Today weather:', todayWeatherResponse);
      console.log('Week forecast:', weekForecastResponse);

      // Validate responses
      if (!todayWeatherResponse || !weekForecastResponse) {
        throw new Error('Invalid weather data received');
      }

      // Process the data with error handling
      let all_today_forecasts_list = [];
      let all_week_forecasts_list = [];

      try {
        const currentDate = transformDateFormat();
        const date = new Date();
        let dt_now = Math.floor(date.getTime() / 1000);

        console.log('Processing today forecasts...');
        all_today_forecasts_list = getTodayForecastWeather(
          weekForecastResponse,
          currentDate,
          dt_now
        );

        console.log('Processing week forecasts...');
        all_week_forecasts_list = getWeekForecastWeather(
          weekForecastResponse,
          ALL_DESCRIPTIONS
        );

        console.log('Today forecasts:', all_today_forecasts_list.length);
        console.log('Week forecasts:', all_week_forecasts_list.length);

      } catch (processingError) {
        console.warn('Data processing failed, using raw data:', processingError);
        // Use raw forecast data as fallback
        if (weekForecastResponse.list) {
          all_today_forecasts_list = weekForecastResponse.list.slice(0, 8);
          all_week_forecasts_list = weekForecastResponse.list.filter((item, index) => index % 8 === 0).slice(0, 6);
        }
      }

      // Set the state with processed data
      setTodayForecast([...all_today_forecasts_list]);
      setTodayWeather({ 
        city: cityName || 'Unknown Location', 
        ...todayWeatherResponse 
      });
      setWeekForecast({
        city: cityName || 'Unknown Location',
        list: all_week_forecasts_list,
      });

      console.log('=== Weather data set successfully ===');
      
    } catch (error) {
      console.error('=== Error in searchChangeHandler ===');
      console.error('Error:', error);
      console.error('Stack:', error.stack);
      
      setError(true);
      setErrorMessage(error.message || 'Something went wrong while fetching weather data');
      
      // Reset states on error
      setTodayWeather(null);
      setTodayForecast([]);
      setWeekForecast(null);
    }

    setIsLoading(false);
    console.log('=== Search Handler Completed ===');
  };

  let appContent = (
    <Box
      xs={12}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      sx={{
        width: '100%',
        minHeight: '500px',
      }}
    >
      <SvgIcon
        component={SplashIcon}
        inheritViewBox
        sx={{ fontSize: { xs: '100px', sm: '120px', md: '140px' } }}
      />
      <Typography
        variant="h4"
        component="h4"
        sx={{
          fontSize: { xs: '12px', sm: '14px' },
          color: 'rgba(255,255,255, .85)',
          fontFamily: 'Poppins',
          textAlign: 'center',
          margin: '2rem 0',
          maxWidth: '80%',
          lineHeight: '22px',
        }}
      >
        Explore current weather data and 6-day forecast of more than 200,000
        cities!
      </Typography>
    </Box>
  );

  // Show weather data if available
  if (todayWeather && todayForecast && weekForecast) {
    console.log('Rendering weather components');
    appContent = (
      <React.Fragment>
        <Grid item xs={12} md={todayWeather ? 6 : 12}>
          <Grid item xs={12}>
            <TodayWeather data={todayWeather} forecastList={todayForecast} />
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <WeeklyForecast data={weekForecast} />
        </Grid>
      </React.Fragment>
    );
  }

  // Show error if there's an error
  if (error) {
    console.log('Rendering error component');
    appContent = (
      <ErrorBox
        margin="3rem auto"
        flex="inherit"
        errorMessage={errorMessage || "Something went wrong. Please try searching for another city."}
      />
    );
  }

  // Show loading if loading
  if (isLoading) {
    console.log('Rendering loading component');
    appContent = (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          minHeight: '500px',
        }}
      >
        <LoadingBox value="1">
          <Typography
            variant="h3"
            component="h3"
            sx={{
              fontSize: { xs: '10px', sm: '12px' },
              color: 'rgba(255, 255, 255, .8)',
              lineHeight: 1,
              fontFamily: 'Poppins',
            }}
          >
            Loading...
          </Typography>
        </LoadingBox>
      </Box>
    );
  }

  return (
    <Container
      sx={{
        maxWidth: { xs: '95%', sm: '80%', md: '1100px' },
        width: '100%',
        height: '100%',
        margin: '0 auto',
        padding: '1rem 0 3rem',
        marginBottom: '1rem',
        borderRadius: {
          xs: 'none',
          sm: '0 0 1rem 1rem',
        },
        boxShadow: {
          xs: 'none',
          sm: 'rgba(0,0,0, 0.5) 0px 10px 15px -3px, rgba(0,0,0, 0.5) 0px 4px 6px -2px',
        },
      }}
    >
      <Grid container columnSpacing={2}>
        <Grid item xs={12}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              width: '100%',
              marginBottom: '1rem',
            }}
          >
            <Box
              component="img"
              sx={{
                height: { xs: '16px', sm: '22px', md: '26px' },
                width: 'auto',
              }}
              alt="logo"
              src={Logo}
            />

            <UTCDatetime />
            
            <Link
              href="https://github.com/Sanju-Barsiwal"
              target="_blank"
              underline="none"
              sx={{ display: 'flex' }}
            >
              <GitHubIcon
                sx={{
                  fontSize: { xs: '20px', sm: '22px', md: '26px' },
                  color: 'white',
                  '&:hover': { color: '#2d95bd' },
                }}
              />
            </Link>
          </Box>
          <Search onSearchChange={searchChangeHandler} />
        </Grid>
        {appContent}
      </Grid>
    </Container>
  );
}

export default App;
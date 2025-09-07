import React from 'react';
import { Grid } from '@mui/material';
import { getWeekDays } from '../../utilities/DatetimeUtils';
import { weatherIcon } from '../../utilities/IconsUtils';
import WeeklyForecastItem from './WeeklyForecastItem';
import ErrorBox from '../Reusable/ErrorBox';
import UnfedForecastBox from '../Reusable/UnfedForecastBox';
import Layout from '../Reusable/Layout';

const WeeklyForecast = ({ data }) => {
  console.log('WeeklyForecast RAW data:', data);
  
  if (!data || !Array.isArray(data) || data.length === 0) {
    console.warn('WeeklyForecast: Invalid or empty data received');
    return (
      <Layout
        title="7 Days Forecast"
        content={<UnfedForecastBox margin="16px" flex="1" />}
        mb="24px"
      />
    );
  }

  // Process the data to extract daily forecasts
  const processedData = data.slice(0, 6).map((item, idx) => {
    console.log(`Processing day ${idx}:`, item);
    
    // Initialize with safe defaults
    let processedItem = {
      day: idx,
      icon: '01d',
      description: 'Clear',
      temperature: 20,
      windSpeed: 0,
      cloudiness: 0,
      humidity: 50
    };

    try {
      // Handle different possible data structures
      
      // Case 1: OpenWeatherMap format
      if (item.weather && Array.isArray(item.weather)) {
        processedItem.icon = item.weather[0]?.icon || '01d';
        processedItem.description = item.weather[0]?.description || item.weather[0]?.main || 'Clear';
      }
      
      // Case 2: Open-Meteo format (likely your case)
      else if (item.weather_code !== undefined) {
        // Map weather codes to icons (WMO Weather interpretation codes)
        const weatherCodeToIcon = {
          0: '01d', 1: '02d', 2: '03d', 3: '04d', 45: '50d', 48: '50d',
          51: '09d', 53: '09d', 55: '09d', 61: '10d', 63: '10d', 65: '10d',
          71: '13d', 73: '13d', 75: '13d', 95: '11d'
        };
        
        const weatherCodeToDescription = {
          0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
          45: 'Fog', 48: 'Fog', 51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
          61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 71: 'Light snow',
          73: 'Snow', 75: 'Heavy snow', 95: 'Thunderstorm'
        };
        
        processedItem.icon = weatherCodeToIcon[item.weather_code] || '01d';
        processedItem.description = weatherCodeToDescription[item.weather_code] || 'Clear';
      }
      
      // Case 3: Direct properties
      else if (item.icon) {
        processedItem.icon = item.icon;
        processedItem.description = item.description || 'Clear';
      }

      // Temperature handling - try multiple sources
      const tempSources = [
        item.temperature_2m_max,  // Open-Meteo
        item.main?.temp,          // OpenWeatherMap
        item.temp,                // Direct property
        item.temperature,         // Alternative
        item.temperature_max      // Alternative
      ];
      
      for (let temp of tempSources) {
        if (temp !== undefined && temp !== null && !isNaN(temp)) {
          processedItem.temperature = Math.round(temp);
          break;
        }
      }

      // Wind speed handling
      const windSources = [
        item.wind_speed_10m_max,  // Open-Meteo
        item.wind?.speed,         // OpenWeatherMap
        item.windSpeed,           // Direct property
        item.wind                 // Direct number
      ];
      
      for (let wind of windSources) {
        if (wind !== undefined && wind !== null && !isNaN(wind)) {
          processedItem.windSpeed = Math.round(wind * 10) / 10;
          break;
        }
      }

      // Cloudiness handling
      const cloudSources = [
        item.cloud_cover,         // Open-Meteo
        item.clouds?.all,         // OpenWeatherMap
        item.cloudiness,          // Direct property
        item.clouds               // Direct number
      ];
      
      for (let cloud of cloudSources) {
        if (cloud !== undefined && cloud !== null && !isNaN(cloud)) {
          processedItem.cloudiness = Math.round(cloud);
          break;
        }
      }

      // Humidity handling
      const humiditySources = [
        item.relative_humidity_2m,           // Open-Meteo (might be array)
        item.precipitation_probability_max,  // Open-Meteo precipitation as alternative
        item.main?.humidity,                 // OpenWeatherMap
        item.humidity                        // Direct property
      ];
      
      for (let humidity of humiditySources) {
        if (humidity !== undefined && humidity !== null) {
          // Handle arrays (take first value)
          if (Array.isArray(humidity)) {
            humidity = humidity[0];
          }
          if (!isNaN(humidity)) {
            processedItem.humidity = Math.round(humidity);
            break;
          }
        }
      }

    } catch (error) {
      console.error(`Error processing forecast item ${idx}:`, error);
    }

    console.log(`Processed day ${idx} result:`, processedItem);
    return processedItem;
  });

  const weekDays = getWeekDays();

  const content = (
    <Grid container spacing={0}>
      {processedData.map((item, idx) => (
        <Grid key={idx} item xs={2}>
          <WeeklyForecastItem
            day={weekDays[idx]}
            src={weatherIcon(item.icon)}
            description={item.description}
            temperature={item.temperature}
            windSpeed={item.windSpeed}
            cloudiness={item.cloudiness}
            humidity={item.humidity}
          />
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Layout
      title="7 Days Forecast"
      content={content}
      mb="24px"
    />
  );
};

export default WeeklyForecast;
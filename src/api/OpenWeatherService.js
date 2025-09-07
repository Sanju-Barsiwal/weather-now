// Updated for Open-Meteo API (free, no API key required)
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

// Comprehensive cities database
const MAJOR_CITIES = [
  // Indian Cities
  { name: 'Delhi', latitude: 28.6139, longitude: 77.2090, countryCode: 'IN' },
  { name: 'New Delhi', latitude: 28.6139, longitude: 77.2090, countryCode: 'IN' },
  { name: 'Mumbai', latitude: 19.0760, longitude: 72.8777, countryCode: 'IN' },
  { name: 'Bangalore', latitude: 12.9716, longitude: 77.5946, countryCode: 'IN' },
  { name: 'Bengaluru', latitude: 12.9716, longitude: 77.5946, countryCode: 'IN' },
  { name: 'Chennai', latitude: 13.0827, longitude: 80.2707, countryCode: 'IN' },
  { name: 'Kolkata', latitude: 22.5726, longitude: 88.3639, countryCode: 'IN' },
  { name: 'Hyderabad', latitude: 17.3850, longitude: 78.4867, countryCode: 'IN' },
  { name: 'Pune', latitude: 18.5204, longitude: 73.8567, countryCode: 'IN' },
  { name: 'Ahmedabad', latitude: 23.0225, longitude: 72.5714, countryCode: 'IN' },
  { name: 'Jaipur', latitude: 26.9124, longitude: 75.7873, countryCode: 'IN' },
  { name: 'Lucknow', latitude: 26.8467, longitude: 80.9462, countryCode: 'IN' },
  { name: 'Kanpur', latitude: 26.4499, longitude: 80.3319, countryCode: 'IN' },
  { name: 'Nagpur', latitude: 21.1458, longitude: 79.0882, countryCode: 'IN' },
  { name: 'Indore', latitude: 22.7196, longitude: 75.8577, countryCode: 'IN' },
  { name: 'Thane', latitude: 19.2183, longitude: 72.9781, countryCode: 'IN' },
  { name: 'Bhopal', latitude: 23.2599, longitude: 77.4126, countryCode: 'IN' },
  { name: 'Visakhapatnam', latitude: 17.6868, longitude: 83.2185, countryCode: 'IN' },
  { name: 'Patna', latitude: 25.5941, longitude: 85.1376, countryCode: 'IN' },
  { name: 'Vadodara', latitude: 22.3072, longitude: 73.1812, countryCode: 'IN' },
  { name: 'Ghaziabad', latitude: 28.6692, longitude: 77.4538, countryCode: 'IN' },
  { name: 'Ludhiana', latitude: 30.9010, longitude: 75.8573, countryCode: 'IN' },
  { name: 'Agra', latitude: 27.1767, longitude: 78.0081, countryCode: 'IN' },
  { name: 'Nashik', latitude: 19.9975, longitude: 73.7898, countryCode: 'IN' },
  { name: 'Faridabad', latitude: 28.4089, longitude: 77.3178, countryCode: 'IN' },
  { name: 'Meerut', latitude: 28.9845, longitude: 77.7064, countryCode: 'IN' },
  { name: 'Rajkot', latitude: 22.3039, longitude: 70.8022, countryCode: 'IN' },
  { name: 'Kalyan-Dombivli', latitude: 19.2350, longitude: 73.1297, countryCode: 'IN' },
  { name: 'Vasai-Virar', latitude: 19.4912, longitude: 72.8054, countryCode: 'IN' },
  
  // US Cities
  { name: 'New York', latitude: 40.7128, longitude: -74.0060, countryCode: 'US' },
  { name: 'Los Angeles', latitude: 34.0522, longitude: -118.2437, countryCode: 'US' },
  { name: 'Chicago', latitude: 41.8781, longitude: -87.6298, countryCode: 'US' },
  { name: 'Houston', latitude: 29.7604, longitude: -95.3698, countryCode: 'US' },
  { name: 'Phoenix', latitude: 33.4484, longitude: -112.0740, countryCode: 'US' },
  { name: 'Philadelphia', latitude: 39.9526, longitude: -75.1652, countryCode: 'US' },
  { name: 'San Antonio', latitude: 29.4241, longitude: -98.4936, countryCode: 'US' },
  { name: 'San Diego', latitude: 32.7157, longitude: -117.1611, countryCode: 'US' },
  { name: 'Dallas', latitude: 32.7767, longitude: -96.7970, countryCode: 'US' },
  { name: 'San Jose', latitude: 37.3382, longitude: -121.8863, countryCode: 'US' },
  { name: 'Austin', latitude: 30.2672, longitude: -97.7431, countryCode: 'US' },
  { name: 'Jacksonville', latitude: 30.3322, longitude: -81.6557, countryCode: 'US' },
  { name: 'Fort Worth', latitude: 32.7555, longitude: -97.3308, countryCode: 'US' },
  { name: 'Columbus', latitude: 39.9612, longitude: -82.9988, countryCode: 'US' },
  { name: 'Charlotte', latitude: 35.2271, longitude: -80.8431, countryCode: 'US' },
  
  // European Cities
  { name: 'London', latitude: 51.5074, longitude: -0.1278, countryCode: 'GB' },
  { name: 'Paris', latitude: 48.8566, longitude: 2.3522, countryCode: 'FR' },
  { name: 'Berlin', latitude: 52.5200, longitude: 13.4050, countryCode: 'DE' },
  { name: 'Madrid', latitude: 40.4168, longitude: -3.7038, countryCode: 'ES' },
  { name: 'Rome', latitude: 41.9028, longitude: 12.4964, countryCode: 'IT' },
  { name: 'Amsterdam', latitude: 52.3676, longitude: 4.9041, countryCode: 'NL' },
  { name: 'Brussels', latitude: 50.8503, longitude: 4.3517, countryCode: 'BE' },
  { name: 'Vienna', latitude: 48.2082, longitude: 16.3738, countryCode: 'AT' },
  { name: 'Zurich', latitude: 47.3769, longitude: 8.5417, countryCode: 'CH' },
  { name: 'Barcelona', latitude: 41.3851, longitude: 2.1734, countryCode: 'ES' },
  { name: 'Munich', latitude: 48.1351, longitude: 11.5820, countryCode: 'DE' },
  { name: 'Milan', latitude: 45.4642, longitude: 9.1900, countryCode: 'IT' },
  
  // Asian Cities
  { name: 'Tokyo', latitude: 35.6762, longitude: 139.6503, countryCode: 'JP' },
  { name: 'Shanghai', latitude: 31.2304, longitude: 121.4737, countryCode: 'CN' },
  { name: 'Beijing', latitude: 39.9042, longitude: 116.4074, countryCode: 'CN' },
  { name: 'Seoul', latitude: 37.5665, longitude: 126.9780, countryCode: 'KR' },
  { name: 'Singapore', latitude: 1.3521, longitude: 103.8198, countryCode: 'SG' },
  { name: 'Hong Kong', latitude: 22.3193, longitude: 114.1694, countryCode: 'HK' },
  { name: 'Bangkok', latitude: 13.7563, longitude: 100.5018, countryCode: 'TH' },
  { name: 'Jakarta', latitude: -6.2088, longitude: 106.8456, countryCode: 'ID' },
  { name: 'Manila', latitude: 14.5995, longitude: 120.9842, countryCode: 'PH' },
  { name: 'Kuala Lumpur', latitude: 3.1390, longitude: 101.6869, countryCode: 'MY' },
  
  // Middle East & Others
  { name: 'Dubai', latitude: 25.2048, longitude: 55.2708, countryCode: 'AE' },
  { name: 'Sydney', latitude: -33.8688, longitude: 151.2093, countryCode: 'AU' },
  { name: 'Melbourne', latitude: -37.8136, longitude: 144.9631, countryCode: 'AU' },
  { name: 'Toronto', latitude: 43.6532, longitude: -79.3832, countryCode: 'CA' },
  { name: 'Vancouver', latitude: 49.2827, longitude: -123.1207, countryCode: 'CA' },
  { name: 'Montreal', latitude: 45.5017, longitude: -73.5673, countryCode: 'CA' },
  { name: 'Istanbul', latitude: 41.0082, longitude: 28.9784, countryCode: 'TR' },
  { name: 'Cairo', latitude: 30.0444, longitude: 31.2357, countryCode: 'EG' },
  { name: 'Tel Aviv', latitude: 32.0853, longitude: 34.7818, countryCode: 'IL' },
  { name: 'Riyadh', latitude: 24.7136, longitude: 46.6753, countryCode: 'SA' },
];

export async function fetchWeatherData(lat, lon) {
  try {
    console.log(`Fetching weather data for lat: ${lat}, lon: ${lon}`);
    
    const response = await fetch(
      `${WEATHER_API_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=auto&forecast_days=7`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const weatherData = await response.json();
    console.log('Raw weather data from Open-Meteo:', weatherData);
    
    // Find city name from our database based on coordinates
    const cityInfo = findClosestCity(lat, lon);
    const cityName = cityInfo ? `${cityInfo.name}, ${cityInfo.countryCode}` : `${lat}, ${lon}`;
    
    // Transform current weather data to match your existing structure
    const currentWeather = {
      name: cityName,
      main: {
        temp: Math.round(weatherData.current.temperature_2m),
        feels_like: Math.round(weatherData.current.apparent_temperature),
        humidity: weatherData.current.relative_humidity_2m,
        pressure: 1013, // Open-Meteo doesn't provide pressure in this endpoint
      },
      weather: [{
        main: getWeatherDescription(weatherData.current.weather_code),
        description: getWeatherDescription(weatherData.current.weather_code),
        icon: getWeatherIcon(weatherData.current.weather_code),
      }],
      wind: {
        speed: weatherData.current.wind_speed_10m,
        deg: weatherData.current.wind_direction_10m,
      },
      visibility: 10000, // Default value as Open-Meteo doesn't provide this
      rain: weatherData.current.precipitation > 0 ? { '1h': weatherData.current.precipitation } : undefined,
      clouds: { all: getCloudCover(weatherData.current.weather_code) },
    };

    // Transform forecast data (use daily data for 6-day forecast)
    const forecastData = {
      list: weatherData.daily.time.slice(0, 6).map((date, index) => ({
        dt: new Date(date).getTime() / 1000, // Convert to Unix timestamp
        dt_txt: date + ' 12:00:00', // Add time for compatibility
        main: {
          temp: Math.round((weatherData.daily.temperature_2m_max[index] + weatherData.daily.temperature_2m_min[index]) / 2),
          temp_min: Math.round(weatherData.daily.temperature_2m_min[index]),
          temp_max: Math.round(weatherData.daily.temperature_2m_max[index]),
          humidity: 50, // Default as daily endpoint doesn't provide humidity
          pressure: 1013, // Default
        },
        weather: [{
          main: getWeatherDescription(weatherData.daily.weather_code[index]),
          description: getWeatherDescription(weatherData.daily.weather_code[index]),
          icon: getWeatherIcon(weatherData.daily.weather_code[index]),
        }],
        wind: {
          speed: weatherData.daily.wind_speed_10m_max[index],
          deg: 0, // Not provided in daily data
        },
        rain: weatherData.daily.precipitation_sum[index] > 0 ? { '1h': weatherData.daily.precipitation_sum[index] } : undefined,
        clouds: { all: getCloudCover(weatherData.daily.weather_code[index]) },
      })),
    };

    console.log('Transformed current weather:', currentWeather);
    console.log('Transformed forecast:', forecastData);
    
    return [currentWeather, forecastData];
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

export async function fetchCities(input) {
  try {
    console.log('Searching cities for input:', input);
    
    if (!input || input.length < 2) {
      return { data: [] };
    }
    
    // Filter cities based on input (case-insensitive, partial match)
    const filteredCities = MAJOR_CITIES.filter(city => 
      city.name.toLowerCase().includes(input.toLowerCase())
    );
    
    console.log('Filtered cities:', filteredCities);
    
    // Return in the expected format
    return {
      data: filteredCities.slice(0, 10) // Limit to 10 results
    };
  } catch (error) {
    console.error('Error in fetchCities:', error);
    return { data: [] };
  }
}

// Helper functions (defined before usage)

// Helper function to find closest city from coordinates
function findClosestCity(lat, lon) {
  let closestCity = null;
  let minDistance = Infinity;
  
  MAJOR_CITIES.forEach(city => {
    const distance = Math.sqrt(
      Math.pow(city.latitude - lat, 2) + Math.pow(city.longitude - lon, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      closestCity = city;
    }
  });
  
  return minDistance < 0.5 ? closestCity : null; // Only return if within ~55km
}

// Helper function to convert Open-Meteo weather codes to descriptions
function getWeatherDescription(weatherCode) {
  const weatherCodes = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  
  return weatherCodes[weatherCode] || 'Unknown';
}

// Helper function to convert Open-Meteo weather codes to icon codes with day/night support
function getWeatherIcon(weatherCode, hour = 12) {
  const isDaytime = hour >= 6 && hour <= 18;
  const dayNightSuffix = isDaytime ? 'd' : 'n';
  
  const iconMapping = {
    0: `01${dayNightSuffix}`, // Clear sky
    1: `02${dayNightSuffix}`, // Mainly clear
    2: `03${dayNightSuffix}`, // Partly cloudy
    3: '04d', // Overcast (no night version)
    45: '50d', // Fog
    48: '50d', // Depositing rime fog
    51: '09d', // Light drizzle
    53: '09d', // Moderate drizzle
    55: '09d', // Dense drizzle
    56: '09d', // Light freezing drizzle
    57: '09d', // Dense freezing drizzle
    61: `10${dayNightSuffix}`, // Slight rain
    63: `10${dayNightSuffix}`, // Moderate rain
    65: `10${dayNightSuffix}`, // Heavy rain
    66: '10d', // Light freezing rain
    67: '10d', // Heavy freezing rain
    71: '13d', // Slight snow fall
    73: '13d', // Moderate snow fall
    75: '13d', // Heavy snow fall
    77: '13d', // Snow grains
    80: '09d', // Slight rain showers
    81: '09d', // Moderate rain showers
    82: '09d', // Violent rain showers
    85: '13d', // Slight snow showers
    86: '13d', // Heavy snow showers
    95: '11d', // Thunderstorm
    96: '11d', // Thunderstorm with slight hail
    99: '11d', // Thunderstorm with heavy hail
  };
  
  return iconMapping[weatherCode] || `01${dayNightSuffix}`;
}

// Helper function to estimate precipitation probability based on weather code
function getPrecipitationProbability(weatherCode) {
  const precipitationCodes = {
    0: 0,   // Clear sky
    1: 0,   // Mainly clear
    2: 0.1, // Partly cloudy
    3: 0.2, // Overcast
    45: 0.3, // Fog
    48: 0.3, // Depositing rime fog
    51: 0.4, // Light drizzle
    53: 0.6, // Moderate drizzle
    55: 0.8, // Dense drizzle
    56: 0.5, // Light freezing drizzle
    57: 0.7, // Dense freezing drizzle
    61: 0.5, // Slight rain
    63: 0.7, // Moderate rain
    65: 0.9, // Heavy rain
    66: 0.6, // Light freezing rain
    67: 0.8, // Heavy freezing rain
    71: 0.6, // Slight snow fall
    73: 0.8, // Moderate snow fall
    75: 0.9, // Heavy snow fall
    77: 0.7, // Snow grains
    80: 0.6, // Slight rain showers
    81: 0.8, // Moderate rain showers
    82: 0.9, // Violent rain showers
    85: 0.7, // Slight snow showers
    86: 0.9, // Heavy snow showers
    95: 0.8, // Thunderstorm
    96: 0.9, // Thunderstorm with slight hail
    99: 0.9, // Thunderstorm with heavy hail
  };
  
  return precipitationCodes[weatherCode] || 0;
}

// Helper function to estimate cloud cover based on weather code
function getCloudCover(weatherCode) {
  const cloudMapping = {
    0: 0,   // Clear sky
    1: 25,  // Mainly clear
    2: 50,  // Partly cloudy
    3: 100, // Overcast
    45: 100, // Fog
    48: 100, // Depositing rime fog
  };
  
  // For precipitation, assume high cloud cover
  if (weatherCode >= 51 && weatherCode <= 99) {
    return 90;
  }
  
  return cloudMapping[weatherCode] || 50;
}
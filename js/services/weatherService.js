/* CropGuard AI - Weather Service Integration */

window.WeatherService = (function() {
  let currentLocation = window.CROP_GUARD_CONFIG.DEFAULT_LOCATION;

  // Realistic mock weather generator based on location & time
  function generateMockWeather(location) {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Simulate typical agricultural region weather (Andhra Pradesh / Telangana climate simulation)
    // Baseline values with mild realistic variance
    const isDay = currentHour >= 6 && currentHour <= 18;
    const temp = isDay ? 28 + Math.floor(Math.random() * 4) : 22 + Math.floor(Math.random() * 3);
    const humidity = 74 + Math.floor(Math.random() * 12); // High humidity scenario
    const windSpeed = 12 + Math.floor(Math.random() * 8); // km/h
    
    // Rain forecast simulation: high chance of rain in afternoon (next 3 hours)
    const rainProbabilityCurrent = 65; // %
    const condition = 'Partly Cloudy with Impending Rain';

    // Generate 24-hour hourly forecast
    const hourlyForecast = [];
    for (let i = 0; i < 24; i++) {
      const forecastTime = new Date(now.getTime() + i * 3600 * 1000);
      const hour = forecastTime.getHours();
      
      // Simulate upcoming rain pattern (heavy rain in hours 2-4, clear tomorrow morning 6am-10am)
      let hourlyRainProb = 20;
      let hourlyWind = 10;
      let hourlyTemp = 26;

      if (i >= 1 && i <= 4) {
        // High rain risk block today
        hourlyRainProb = 75 - (i * 5);
        hourlyWind = 18;
        hourlyTemp = 25;
      } else if (hour >= 6 && hour <= 10 && i > 12) {
        // Tomorrow morning clear safe window!
        hourlyRainProb = 12;
        hourlyWind = 7;
        hourlyTemp = 24 + (hour - 6);
      } else {
        hourlyRainProb = 25 + Math.floor(Math.random() * 15);
        hourlyWind = 11 + Math.floor(Math.random() * 4);
        hourlyTemp = 27;
      }

      hourlyForecast.push({
        time: forecastTime,
        hourFormatted: forecastTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        dayFormatted: i < (24 - currentHour) ? 'Today' : 'Tomorrow',
        tempC: hourlyTemp,
        rainProbability: hourlyRainProb,
        windKmh: hourlyWind,
        humidity: 70 + Math.floor(Math.random() * 15),
        condition: hourlyRainProb > 50 ? 'Light Rain' : 'Partly Cloudy'
      });
    }

    return {
      isMock: true,
      location: location,
      updatedAt: now.toISOString(),
      current: {
        tempC: temp,
        humidity: humidity,
        rainProbability: rainProbabilityCurrent,
        windKmh: windSpeed,
        condition: condition,
        icon: '🌦️'
      },
      hourly: hourlyForecast
    };
  }

  return {
    // Get stored or active location
    getLocation: function() {
      return currentLocation;
    },

    // Set manual location
    setLocation: function(city, district, state) {
      currentLocation = {
        city: city || 'Custom Location',
        district: district || city,
        state: state || 'India',
        country: 'India',
        lat: 16.3,
        lon: 80.4
      };
      return currentLocation;
    },

    // Browser Geolocation detection
    detectLocation: function() {
      return new Promise((resolve) => {
        if (!navigator.geolocation) {
          console.warn('Geolocation not supported by browser. Falling back to default location.');
          resolve({ success: false, location: currentLocation, reason: 'unsupported' });
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (pos) => {
            currentLocation = {
              city: 'Detected Field Location',
              district: 'Local District',
              state: 'Local Region',
              country: 'India',
              lat: pos.coords.latitude,
              lon: pos.coords.longitude
            };
            resolve({ success: true, location: currentLocation });
          },
          (err) => {
            console.warn('Geolocation access denied or failed:', err.message);
            resolve({ success: false, location: currentLocation, reason: 'denied' });
          },
          { timeout: 8000, maximumAge: 60000 }
        );
      });
    },

    // Fetch Weather Data (Live API or isolated Mock Provider)
    getWeather: async function(locationOverride) {
      const loc = locationOverride || currentLocation;
      const apiKey = window.CROP_GUARD_CONFIG.WEATHER_API_KEY;

      if (apiKey && apiKey.trim() !== '') {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${apiKey}`
          );
          if (response.ok) {
            const data = await response.json();
            // Format OpenWeatherMap API payload
            const currentItem = data.list[0];
            return {
              isMock: false,
              location: loc,
              updatedAt: new Date().toISOString(),
              current: {
                tempC: Math.round(currentItem.main.temp),
                humidity: currentItem.main.humidity,
                rainProbability: Math.round((currentItem.pop || 0) * 100),
                windKmh: Math.round(currentItem.wind.speed * 3.6),
                condition: currentItem.weather[0].description,
                icon: '🌦️'
              },
              hourly: data.list.slice(0, 12).map((item) => ({
                time: new Date(item.dt * 1000),
                hourFormatted: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                dayFormatted: 'Forecast',
                tempC: Math.round(item.main.temp),
                rainProbability: Math.round((item.pop || 0) * 100),
                windKmh: Math.round(item.wind.speed * 3.6),
                humidity: item.main.humidity,
                condition: item.weather[0].description
              }))
            };
          }
        } catch (err) {
          console.warn('Live Weather API request failed. Using mock weather provider fallback.', err);
        }
      }

      // Default isolated mock provider if API key absent or network fails
      return generateMockWeather(loc);
    }
  };
})();

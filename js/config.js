/* CropGuard AI - Global Configuration */

window.CROP_GUARD_CONFIG = {
  APP_NAME: 'CropGuard AI',
  VERSION: '1.0.0',
  DEFAULT_LANGUAGE: 'EN',
  
  // API Keys (Read from window/environment fallback)
  WEATHER_API_KEY: window.WEATHER_API_KEY || '',
  AI_API_KEY: window.AI_API_KEY || '',
  
  // Default Location (Andhra Pradesh, India)
  DEFAULT_LOCATION: {
    city: 'Guntur',
    district: 'Guntur',
    state: 'Andhra Pradesh',
    country: 'India',
    lat: 16.3067,
    lon: 80.4365
  },
  
  // Weather Safety Decision Engine Thresholds
  THRESHOLDS: {
    MAX_SPRAY_RAIN_PROBABILITY: 40, // Avoid spraying if rain chance > 40%
    MAX_SPRAY_WIND_SPEED_KMH: 15,    // Avoid spraying if wind > 15 km/h (drift hazard)
    MIN_DRY_HOURS_REQUIRED: 3,       // Required dry window post-spray
    MAX_SAFE_TEMP_C: 35,             // High temp can burn leaves with chemicals
    HIGH_FUNGAL_HUMIDITY_MIN: 75     // Humidity above 75% increases fungal outbreak risk
  },
  
  // Supported Crops
  CROPS: [
    { id: 'rice', name: 'Rice', icon: '🌾', category: 'Cereals' },
    { id: 'tomato', name: 'Tomato', icon: '🍅', category: 'Vegetables' },
    { id: 'cotton', name: 'Cotton', icon: '☁️', category: 'Fiber' },
    { id: 'maize', name: 'Maize', icon: '🌽', category: 'Cereals' },
    { id: 'chilli', name: 'Chilli', icon: '🌶️', category: 'Spices' },
    { id: 'groundnut', name: 'Groundnut', icon: '🥜', category: 'Oilseeds' },
    { id: 'wheat', name: 'Wheat', icon: '🌾', category: 'Cereals' }
  ]
};

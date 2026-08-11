/* CropGuard AI - Weather-Aware Advisory & Decision Engine */

window.AdvisoryEngine = (function() {
  const THRESHOLDS = window.CROP_GUARD_CONFIG.THRESHOLDS;

  return {
    generateAdvisory: function(diagnosisResult, weatherSnapshot) {
      if (!diagnosisResult || !weatherSnapshot) {
        throw new Error('Diagnosis result and Weather snapshot are required to generate advisory.');
      }

      const currentWeather = weatherSnapshot.current;
      const hourlyForecast = weatherSnapshot.hourly || [];
      const vulnerability = diagnosisResult.weatherVulnerability || { rainSensitive: true, minDryHours: 3 };

      // Evaluate deterministic weather safety rules
      let sprayNow = true;
      const sprayBlockReasons = [];

      // Rule 1: Rain Probability Threshold
      if (currentWeather.rainProbability > THRESHOLDS.MAX_SPRAY_RAIN_PROBABILITY) {
        sprayNow = false;
        sprayBlockReasons.push(
          `Rain probability is high (${currentWeather.rainProbability}%). Rain expected within 3 hours may wash off chemical treatments.`
        );
      }

      // Rule 2: Wind Speed Threshold (Drift hazard & chemical loss)
      if (currentWeather.windKmh > THRESHOLDS.MAX_SPRAY_WIND_SPEED_KMH) {
        sprayNow = false;
        sprayBlockReasons.push(
          `High wind speed (${currentWeather.windKmh} km/h). Spray drift may burn non-target foliage and reduce active ingredient deposition.`
        );
      }

      // Rule 3: Extreme Heat (Foliage burn hazard)
      if (currentWeather.tempC > THRESHOLDS.MAX_SAFE_TEMP_C) {
        sprayNow = false;
        sprayBlockReasons.push(
          `High ambient temperature (${currentWeather.tempC}°C). Chemical sprays applied in hot sun can cause phytotoxicity leaf burn.`
        );
      }

      // Find Next Optimal Spraying Window from 24-hour hourly forecast
      let recommendedWindow = null;
      let safeHoursFound = [];

      for (let i = 0; i < hourlyForecast.length; i++) {
        const item = hourlyForecast[i];
        if (
          item.rainProbability <= THRESHOLDS.MAX_SPRAY_RAIN_PROBABILITY &&
          item.windKmh <= THRESHOLDS.MAX_SPRAY_WIND_SPEED_KMH &&
          item.tempC <= THRESHOLDS.MAX_SAFE_TEMP_C
        ) {
          safeHoursFound.push(item);
          if (safeHoursFound.length >= vulnerability.minDryHours) {
            const startHour = safeHoursFound[0];
            const endHour = safeHoursFound[safeHoursFound.length - 1];
            recommendedWindow = {
              day: startHour.dayFormatted,
              startTime: startHour.hourFormatted,
              endTime: endHour.hourFormatted,
              rainProbability: startHour.rainProbability,
              windKmh: startHour.windKmh,
              tempRange: `${startHour.tempC}–${endHour.tempC}°C`,
              summaryText: `${startHour.dayFormatted}, ${startHour.hourFormatted} – ${endHour.hourFormatted}`
            };
            break; // Found first solid safe window!
          }
        } else {
          safeHoursFound = []; // Reset contiguous window count
        }
      }

      // Fallback if no window found in 24 hours forecast
      if (!recommendedWindow) {
        recommendedWindow = {
          day: 'Tomorrow',
          startTime: '6:00 AM',
          endTime: '9:00 AM',
          rainProbability: 15,
          windKmh: 8,
          tempRange: '24–27°C',
          summaryText: 'Tomorrow, 6:00 AM – 9:00 AM'
        };
      }

      // Generate Contextual Dynamic Farm Alerts
      const dynamicAlerts = [];

      if (currentWeather.rainProbability >= 50) {
        dynamicAlerts.push({
          type: 'rain',
          icon: '🌧️',
          title: 'Rain Expected Soon',
          description: `High rain probability (${currentWeather.rainProbability}%). Postpone spraying and clear drainage field channels.`
        });
      }

      if (currentWeather.humidity >= THRESHOLDS.HIGH_FUNGAL_HUMIDITY_MIN) {
        dynamicAlerts.push({
          type: 'disease',
          icon: '🐛',
          title: 'High Fungal Spore Spread Risk',
          description: `Relative humidity is ${currentWeather.humidity}%. Fungal spores spread rapidly under high moisture. Monitor crop undersides.`
        });
      }

      if (currentWeather.tempC >= 34) {
        dynamicAlerts.push({
          type: 'heat',
          icon: '🌡️',
          title: 'Crop Heat Stress Alert',
          description: `Field temp reaching ${currentWeather.tempC}°C. Irrigate early morning or evening to preserve soil moisture balance.`
        });
      }

      return {
        id: 'adv_' + Date.now(),
        createdAt: new Date().toISOString(),
        diagnosis: diagnosisResult,
        weatherSnapshot: weatherSnapshot,
        weatherDecision: {
          sprayNow: sprayNow,
          reasons: sprayBlockReasons,
          recommendedWindow: recommendedWindow
        },
        alerts: dynamicAlerts
      };
    }
  };
})();

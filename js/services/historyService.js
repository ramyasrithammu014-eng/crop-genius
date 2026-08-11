/* CropGuard AI - Scan History LocalStorage Service */

window.HistoryService = (function() {
  const STORAGE_KEY = 'cropguard_scan_history';

  // Realistic seed history entries for instant demo experience
  const DEMO_SEED_HISTORY = [
    {
      id: 'adv_demo_1',
      createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      diagnosis: {
        diagnosisName: 'Rice Blast (Magnaporthe oryzae)',
        crop: 'Rice',
        confidence: 91,
        severity: 'moderate',
        symptoms: ['Spindle-shaped lesions', 'Brown margins', 'Gray centers']
      },
      weatherSnapshot: {
        current: { tempC: 29, humidity: 78, rainProbability: 65, windKmh: 18 }
      },
      weatherDecision: {
        sprayNow: false,
        reasons: ['Rain probability is high (65%). Rain expected within 3 hours.'],
        recommendedWindow: { summaryText: 'Tomorrow, 6:00 AM – 9:00 AM' }
      }
    },
    {
      id: 'adv_demo_2',
      createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      diagnosis: {
        diagnosisName: 'Tomato Late Blight (Phytophthora infestans)',
        crop: 'Tomato',
        confidence: 94,
        severity: 'high',
        symptoms: ['Dark gray spots on leaves', 'White fuzzy mold on underside']
      },
      weatherSnapshot: {
        current: { tempC: 24, humidity: 82, rainProbability: 20, windKmh: 9 }
      },
      weatherDecision: {
        sprayNow: true,
        reasons: [],
        recommendedWindow: { summaryText: 'Today, 7:00 AM – 10:00 AM' }
      }
    }
  ];

  function loadFromStorage() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        // Seed initial demo history
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_SEED_HISTORY));
        return DEMO_SEED_HISTORY;
      }
      return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to parse scan history from LocalStorage.', e);
      return DEMO_SEED_HISTORY;
    }
  }

  function saveToStorage(historyArray) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(historyArray));
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }
  }

  return {
    getAll: function() {
      return loadFromStorage();
    },

    getById: function(id) {
      const all = loadFromStorage();
      return all.find(item => item.id === id);
    },

    save: function(advisoryObj) {
      const all = loadFromStorage();
      // Unshift to place latest scan on top
      all.unshift(advisoryObj);
      saveToStorage(all);
      return advisoryObj;
    },

    delete: function(id) {
      let all = loadFromStorage();
      all = all.filter(item => item.id !== id);
      saveToStorage(all);
      return all;
    },

    clear: function() {
      localStorage.removeItem(STORAGE_KEY);
    }
  };
})();

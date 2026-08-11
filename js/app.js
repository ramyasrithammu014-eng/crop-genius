/* CropGuard AI - Main Application Coordinator & UI Router */

document.addEventListener('DOMContentLoaded', async function() {

  // Global State
  let currentView = 'view-dashboard';
  let activeWeather = null;
  let selectedCropId = null;
  let selectedImageFile = null;
  let selectedPresetKey = null;
  let currentAdvisory = null;

  // DOM Elements
  const viewSections = document.querySelectorAll('.view-section');
  const navItems = document.querySelectorAll('.nav-item');
  const toastContainer = document.getElementById('toast-container');

  // --- 1. TOAST NOTIFICATION UTILITY ---
  function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>🌱</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => toast.remove(), 250);
    }, duration);
  }

  // --- 2. MULTILINGUAL UI UPDATER ---
  function applyLanguageStrings() {
    const t = window.i18n.t;
    document.querySelectorAll('[data-i18n]').forEach(elem => {
      const key = elem.getAttribute('data-i18n');
      if (key) elem.textContent = t(key);
    });
    document.getElementById('lang-label').textContent = window.i18n.getLanguage();
  }

  // Language toggle button listener
  document.getElementById('btn-lang-toggle').addEventListener('click', () => {
    const current = window.i18n.getLanguage();
    const next = current === 'EN' ? 'TE' : 'EN';
    window.i18n.setLanguage(next);
    applyLanguageStrings();
    showToast(`Language switched to ${next === 'TE' ? 'తెలుగు (Telugu)' : 'English'}`);
  });

  window.addEventListener('languageChanged', applyLanguageStrings);

  // --- 3. VIEW ROUTER ---
  function navigateTo(viewId) {
    viewSections.forEach(section => {
      if (section.id === viewId) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    navItems.forEach(item => {
      if (item.getAttribute('data-target') === viewId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    currentView = viewId;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh view specific data if needed
    if (viewId === 'view-history') renderHistoryList();
    if (viewId === 'view-alerts') renderFullAlerts();
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const target = item.getAttribute('data-target');
      if (target) navigateTo(target);
    });
  });

  document.getElementById('brand-logo').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('view-dashboard');
  });

  document.getElementById('btn-hero-scan').addEventListener('click', () => {
    navigateTo('view-scan');
  });

  document.getElementById('link-view-all-history').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('view-history');
  });

  // --- 4. WEATHER & LOCATION ENGINE ---
  async function loadWeather(locOverride) {
    const locText = document.getElementById('weather-loc-text');
    const badge = document.getElementById('weather-source-badge');

    locText.textContent = `${locOverride ? locOverride.city : window.WeatherService.getLocation().city}, ${locOverride ? locOverride.state : window.WeatherService.getLocation().state}`;

    try {
      activeWeather = await window.WeatherService.getWeather(locOverride);
      
      document.getElementById('weather-temp').textContent = `${activeWeather.current.tempC}°C`;
      document.getElementById('weather-cond').textContent = activeWeather.current.condition;
      document.getElementById('weather-humidity').textContent = `${activeWeather.current.humidity}%`;
      document.getElementById('weather-rain-prob').textContent = `${activeWeather.current.rainProbability}%`;
      document.getElementById('weather-wind').textContent = `${activeWeather.current.windKmh} km/h`;
      badge.textContent = activeWeather.isMock ? 'Demo Signals' : 'Live API';

      renderDashboardAlerts();
    } catch (err) {
      console.error('Weather load error:', err);
      showToast('⚠ Live weather unavailable. Using regional weather estimate.');
    }
  }

  // Location Modal handlers
  const locModal = document.getElementById('modal-location');
  document.getElementById('btn-change-loc').addEventListener('click', () => {
    locModal.classList.add('active');
  });
  document.getElementById('btn-close-loc-modal').addEventListener('click', () => {
    locModal.classList.remove('active');
  });

  document.getElementById('btn-detect-gps').addEventListener('click', async () => {
    showToast('📡 Detecting GPS coordinates...');
    const result = await window.WeatherService.detectLocation();
    locModal.classList.remove('active');
    if (result.success) {
      showToast('✅ Field location detected via GPS!');
      loadWeather(result.location);
    } else {
      showToast('⚠ GPS permission denied. Using manual location.');
    }
  });

  document.getElementById('form-manual-loc').addEventListener('submit', (e) => {
    e.preventDefault();
    const city = document.getElementById('loc-city').value;
    const dist = document.getElementById('loc-district').value;
    const state = document.getElementById('loc-state').value;
    const loc = window.WeatherService.setLocation(city, dist, state);
    locModal.classList.remove('active');
    showToast(`✅ Location updated to ${city}, ${state}`);
    loadWeather(loc);
  });

  // --- 5. RENDER DYNAMIC FIELD ALERTS ---
  function renderDashboardAlerts() {
    const container = document.getElementById('alerts-list');
    container.innerHTML = '';

    if (!activeWeather) return;

    // Use Advisory Engine helper to generate alerts from weather
    const mockDiagnosis = { weatherVulnerability: { rainSensitive: true, minDryHours: 3 } };
    const tempAdv = window.AdvisoryEngine.generateAdvisory(
      { diagnosisName: 'Crop Health Check', crop: 'Field', confidence: 90, severity: 'moderate', symptoms: [], treatments: [], weatherVulnerability: { rainSensitive: true, minDryHours: 3 } },
      activeWeather
    );

    if (tempAdv.alerts && tempAdv.alerts.length > 0) {
      tempAdv.alerts.forEach(alert => {
        const card = document.createElement('div');
        card.className = `alert-card ${alert.type}`;
        card.innerHTML = `
          <div class="alert-icon">${alert.icon}</div>
          <div>
            <div class="alert-title">${alert.title}</div>
            <div class="alert-desc">${alert.description}</div>
          </div>
        `;
        container.appendChild(card);
      });
    } else {
      container.innerHTML = `
        <div style="background: white; border: 1px solid var(--border-color); padding: 12px; border-radius: 12px; font-size: 0.82rem; color: var(--text-muted);">
          ✅ Weather conditions are stable today. No active crop alerts for your field.
        </div>
      `;
    }
  }

  function renderFullAlerts() {
    const container = document.getElementById('full-alerts-list');
    container.innerHTML = document.getElementById('alerts-list').innerHTML;
  }

  // --- 6. CROP SCAN WIZARD CONTROLLER ---
  function renderCropSelector() {
    const grid = document.getElementById('crop-selector-grid');
    grid.innerHTML = '';
    const crops = window.CROP_GUARD_CONFIG.CROPS;

    crops.forEach(c => {
      const card = document.createElement('div');
      card.className = `crop-card ${selectedCropId === c.id ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="crop-icon">${c.icon}</div>
        <div class="crop-name">${c.name}</div>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.crop-card').forEach(el => el.classList.remove('selected'));
        card.classList.add('selected');
        selectedCropId = c.id;
        document.getElementById('btn-step1-next').removeAttribute('disabled');
      });
      grid.appendChild(card);
    });
  }

  function renderSamplePresets() {
    const row = document.getElementById('sample-photos-row');
    row.innerHTML = '';
    const presets = window.AIDiagnosisService.getSamplePresets();

    Object.keys(presets).forEach(key => {
      const p = presets[key];
      const chip = document.createElement('div');
      chip.className = 'sample-photo-chip';
      chip.innerHTML = `
        <img src="${p.imageThumb}" alt="${p.label}" class="sample-img-thumb">
        <span>${p.label}</span>
      `;
      chip.addEventListener('click', () => {
        selectedPresetKey = key;
        selectedImageFile = null;
        showPreviewImage(p.imageThumb, p.label);
      });
      row.appendChild(chip);
    });
  }

  function showPreviewImage(src, name) {
    const previewBox = document.getElementById('image-preview-box');
    const previewImg = document.getElementById('image-preview-img');
    const nameLabel = document.getElementById('preview-filename');

    previewImg.src = src;
    nameLabel.textContent = name;
    previewBox.classList.remove('hidden');
    document.getElementById('upload-dropzone').classList.add('hidden');
    document.getElementById('btn-step2-next').removeAttribute('disabled');
  }

  function resetImagePreview() {
    selectedImageFile = null;
    selectedPresetKey = null;
    document.getElementById('image-preview-box').classList.add('hidden');
    document.getElementById('upload-dropzone').classList.remove('hidden');
    document.getElementById('btn-step2-next').setAttribute('disabled', 'true');
  }

  // Wizard Navigation Step Handlers
  document.getElementById('btn-step1-next').addEventListener('click', () => {
    document.getElementById('step-pane-1').classList.add('hidden');
    document.getElementById('step-pane-2').classList.remove('hidden');
    document.getElementById('wiz-bar-2').style.background = 'var(--primary-dark)';
  });

  document.getElementById('btn-step2-back').addEventListener('click', () => {
    document.getElementById('step-pane-2').classList.add('hidden');
    document.getElementById('step-pane-1').classList.remove('hidden');
    document.getElementById('wiz-bar-2').style.background = '#e2e8f0';
  });

  document.getElementById('btn-step2-next').addEventListener('click', () => {
    document.getElementById('step-pane-2').classList.add('hidden');
    document.getElementById('step-pane-3').classList.remove('hidden');
    document.getElementById('wiz-bar-3').style.background = 'var(--primary-dark)';
  });

  document.getElementById('btn-step3-back').addEventListener('click', () => {
    document.getElementById('step-pane-3').classList.add('hidden');
    document.getElementById('step-pane-2').classList.remove('hidden');
    document.getElementById('wiz-bar-3').style.background = '#e2e8f0';
  });

  // Dropzone and File Picker
  const dropzone = document.getElementById('upload-dropzone');
  const fileInput = document.getElementById('file-input-hidden');

  dropzone.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const val = window.AIDiagnosisService.validateImage(file);
      if (!val.valid) {
        showToast(`⚠ ${val.message}`);
        return;
      }
      selectedImageFile = file;
      selectedPresetKey = null;
      const reader = new FileReader();
      reader.onload = (evt) => showPreviewImage(evt.target.result, file.name);
      reader.readAsDataURL(file);
    }
  });

  document.getElementById('btn-remove-photo').addEventListener('click', (e) => {
    e.stopPropagation();
    resetImagePreview();
  });

  // Start AI Analysis Action
  document.getElementById('btn-start-analysis').addEventListener('click', async () => {
    document.getElementById('step-pane-3').classList.add('hidden');
    document.getElementById('step-pane-4').classList.remove('hidden');

    const previewSrc = document.getElementById('image-preview-img').src;
    document.getElementById('scanner-preview-img').src = previewSrc;

    // Progress animation updates
    const onProgress = (stepNum, text) => {
      document.querySelectorAll('.progress-step').forEach((el, idx) => {
        if (idx + 1 < stepNum) {
          el.className = 'progress-step done';
        } else if (idx + 1 === stepNum) {
          el.className = 'progress-step active';
        } else {
          el.className = 'progress-step';
        }
      });
    };

    try {
      const diagResult = await window.AIDiagnosisService.analyzeCropImage({
        cropId: selectedCropId,
        imageFile: selectedImageFile,
        imagePreset: selectedPresetKey,
        context: {
          age: document.getElementById('ctx-crop-age').value,
          area: document.getElementById('ctx-affected-area').value,
          symptoms: document.getElementById('ctx-symptoms').value
        }
      }, onProgress);

      // Generate Weather-aware Advisory
      currentAdvisory = window.AdvisoryEngine.generateAdvisory(diagResult, activeWeather);
      
      // Save to History automatically
      window.HistoryService.save(currentAdvisory);

      // Render Result Screen and navigate
      renderResultScreen(currentAdvisory);
      
      // Reset Wizard state for next scan
      resetWizardPanes();
      navigateTo('view-result');
      showToast('✅ Crop Advisory generated successfully!');

    } catch (err) {
      console.error('Analysis error:', err);
      showToast('❌ Analysis failed. Please try again.');
      resetWizardPanes();
      navigateTo('view-scan');
    }
  });

  function resetWizardPanes() {
    document.getElementById('step-pane-4').classList.add('hidden');
    document.getElementById('step-pane-3').classList.add('hidden');
    document.getElementById('step-pane-2').classList.add('hidden');
    document.getElementById('step-pane-1').classList.remove('hidden');
    document.getElementById('wiz-bar-2').style.background = '#e2e8f0';
    document.getElementById('wiz-bar-3').style.background = '#e2e8f0';
  }

  // --- 7. RENDER RESULT & ADVISORY SCREEN ---
  function renderResultScreen(advisory) {
    const diag = advisory.diagnosis;
    const dec = advisory.weatherDecision;

    document.getElementById('result-timestamp').textContent = new Date(advisory.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    document.getElementById('res-crop-name').textContent = diag.crop;
    document.getElementById('res-diagnosis-name').textContent = diag.diagnosisName;
    document.getElementById('res-confidence-val').textContent = `${diag.confidence}%`;
    document.getElementById('res-confidence-bar').style.width = `${diag.confidence}%`;

    // Severity badge styling
    const sevBadge = document.getElementById('res-severity-badge');
    sevBadge.textContent = `🔴 ${(diag.severity || 'moderate').toUpperCase()}`;

    // Weather Timing Card (Key Differentiator)
    const timingCard = document.getElementById('res-timing-card');
    const timingBanner = document.getElementById('res-timing-banner');
    const timingIcon = document.getElementById('res-timing-icon');
    const timingTitle = document.getElementById('res-timing-title');
    const timingReason = document.getElementById('res-timing-reason');
    const windowTime = document.getElementById('res-window-time');
    const windowDetails = document.getElementById('res-window-details');

    if (dec.sprayNow) {
      timingCard.className = 'card action-timing-card safe';
      timingBanner.className = 'timing-status-banner allowed';
      timingIcon.textContent = '✅';
      timingTitle.textContent = 'Safe to Apply Treatment Now';
      timingReason.textContent = 'Current weather conditions are clear with low rain risk & safe wind speeds.';
    } else {
      timingCard.className = 'card action-timing-card';
      timingBanner.className = 'timing-status-banner blocked';
      timingIcon.textContent = '❌';
      timingTitle.textContent = 'Avoid Spraying Right Now';
      timingReason.textContent = dec.reasons[0] || 'Unfavorable rain/wind conditions detected.';
    }

    if (dec.recommendedWindow) {
      const win = dec.recommendedWindow;
      windowTime.textContent = win.summaryText || `${win.day}, ${win.startTime} – ${win.endTime}`;
      windowDetails.innerHTML = `
        <span>🌧️ Rain: ${win.rainProbability}%</span>
        <span>💨 Wind: ${win.windKmh} km/h</span>
        <span>🌡️ Temp: ${win.tempRange}</span>
      `;
    }

    // Symptoms List
    const symList = document.getElementById('res-symptoms-list');
    symList.innerHTML = '';
    (diag.symptoms || []).forEach(sym => {
      const li = document.createElement('li');
      li.style.fontSize = '0.82rem';
      li.style.marginBottom = '6px';
      li.style.display = 'flex';
      li.style.alignItems = 'center';
      li.style.gap = '8px';
      li.innerHTML = `<span style="color: var(--primary-light); font-weight: 800;">✓</span> <span>${sym}</span>`;
      symList.appendChild(li);
    });

    // Agronomic Treatment Protocol
    if (diag.physicalControl && diag.physicalControl.length > 0) {
      document.getElementById('res-physical-action').textContent = diag.physicalControl[0];
    }

    if (diag.treatments && diag.treatments.length > 0) {
      const tr = diag.treatments[0];
      document.getElementById('res-treatment-name').textContent = tr.name;
      document.getElementById('res-active-ing').textContent = tr.activeIngredient;
      document.getElementById('res-dosage').textContent = tr.dosage;
      document.getElementById('res-phi').textContent = `${tr.phiDays} Days`;
      document.getElementById('res-ppe').textContent = tr.safetyPrecautions;
    }
  }

  // Result Actions Buttons
  document.getElementById('btn-result-back').addEventListener('click', () => navigateTo('view-dashboard'));
  document.getElementById('btn-res-scan-another').addEventListener('click', () => {
    resetWizardPanes();
    resetImagePreview();
    navigateTo('view-scan');
  });

  document.getElementById('btn-share-advisory').addEventListener('click', () => {
    if (currentAdvisory) {
      window.ExportService.shareAdvisory(currentAdvisory, showToast);
    }
  });

  document.getElementById('btn-download-advisory').addEventListener('click', () => {
    if (currentAdvisory) {
      window.ExportService.downloadAdvisory(currentAdvisory);
      showToast('📥 Advisory text file downloaded!');
    }
  });

  // --- 8. DEMO MODE ("⚡ Try Demo Scan") ---
  document.getElementById('btn-quick-demo').addEventListener('click', async () => {
    showToast('⚡ Loading Hackathon Preset Demo Scan...');
    
    // Auto-select Rice Blast preset
    selectedCropId = 'rice';
    selectedPresetKey = 'rice';
    const presets = window.AIDiagnosisService.getSamplePresets();
    const demoPreset = presets.rice;

    // Build realistic Rice Blast demo advisory
    const diagResult = {
      diseaseId: 'rice_blast',
      diagnosisName: 'Rice Blast (Magnaporthe oryzae)',
      crop: 'Rice',
      confidence: 91,
      severity: 'moderate',
      category: 'Fungal',
      symptoms: [
        'Spindle-shaped lesions with brown margins on leaf blade',
        'Grayish-white center pattern detected',
        'High humidity accelerated lesion expansion'
      ],
      causes: ['Relative humidity > 78%', 'Excess nitrogen fertilizer application'],
      physicalControl: ['Remove severely infected leaf tips and burn outside field.'],
      treatments: [
        {
          name: 'Tricyclazole 75% WP',
          activeIngredient: 'Tricyclazole',
          dosage: '0.6 g per liter of water (120 g/acre in 200L water)',
          applicationMethod: 'Foliar knapsack spray',
          safetyPrecautions: 'Wear protective mask & gloves. Keep cattle away for 24h.',
          phiDays: 21
        }
      ],
      weatherVulnerability: { rainSensitive: true, minDryHours: 3 }
    };

    // Force high rain risk weather snapshot for clear decision demo
    const demoWeather = {
      isMock: true,
      current: { tempC: 29, humidity: 78, rainProbability: 72, windKmh: 18, condition: 'Impending Rain' },
      hourly: [
        { dayFormatted: 'Tomorrow', hourFormatted: '06:00 AM', rainProbability: 12, windKmh: 7, tempC: 24 },
        { dayFormatted: 'Tomorrow', hourFormatted: '07:00 AM', rainProbability: 10, windKmh: 6, tempC: 25 },
        { dayFormatted: 'Tomorrow', hourFormatted: '08:00 AM', rainProbability: 14, windKmh: 8, tempC: 27 },
        { dayFormatted: 'Tomorrow', hourFormatted: '09:00 AM', rainProbability: 15, windKmh: 9, tempC: 28 }
      ]
    };

    currentAdvisory = window.AdvisoryEngine.generateAdvisory(diagResult, demoWeather);
    window.HistoryService.save(currentAdvisory);
    renderResultScreen(currentAdvisory);
    navigateTo('view-result');
  });

  // --- 9. RENDER SCAN HISTORY VIEW ---
  function renderHistoryList() {
    const listContainer = document.getElementById('full-history-list');
    const recentContainer = document.getElementById('recent-scans-list');
    const history = window.HistoryService.getAll();

    if (history.length === 0) {
      const emptyHtml = `
        <div style="text-align: center; padding: 24px; color: var(--text-muted);">
          <p>No past crop scans saved yet.</p>
        </div>
      `;
      listContainer.innerHTML = emptyHtml;
      recentContainer.innerHTML = emptyHtml;
      return;
    }

    const renderItemHtml = (item) => {
      const diag = item.diagnosis;
      const dec = item.weatherDecision;
      const dateStr = new Date(item.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' });

      return `
        <div class="history-item" data-id="${item.id}">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="history-crop-badge">${diag.crop || 'Crop'}</span>
              <strong style="font-size: 0.88rem;">${diag.diagnosisName}</strong>
            </div>
            <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 4px;">
              Scan Date: ${dateStr} | ${dec.sprayNow ? '✅ Spray Safe' : '❌ Avoid Spraying'}
            </div>
          </div>
          <span style="font-size: 1.1rem; color: var(--text-muted);">→</span>
        </div>
      `;
    };

    listContainer.innerHTML = history.map(renderItemHtml).join('');
    recentContainer.innerHTML = history.slice(0, 3).map(renderItemHtml).join('');

    // Click handler for history items to open advisory
    document.querySelectorAll('.history-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        const found = window.HistoryService.getById(id);
        if (found) {
          currentAdvisory = found;
          renderResultScreen(found);
          navigateTo('view-result');
        }
      });
    });
  }

  document.getElementById('btn-clear-history').addEventListener('click', () => {
    if (confirm('Clear all scan history?')) {
      window.HistoryService.clear();
      renderHistoryList();
      showToast('Scan history cleared.');
    }
  });

  // --- INITIALIZATION ---
  applyLanguageStrings();
  renderCropSelector();
  renderSamplePresets();
  await loadWeather();
  renderHistoryList();

});

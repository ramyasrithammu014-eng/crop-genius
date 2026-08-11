/* CropGuard AI - Multilingual i18n Engine (English & Telugu) */

(function() {
  const translations = {
    EN: {
      appName: 'CropGuard AI',
      tagline: 'See the problem. Know what to do. Act at the right time.',
      dashboard: 'Dashboard',
      scanCrop: 'Scan My Crop',
      alerts: 'Farm Alerts',
      history: 'Scan History',
      tryDemo: '⚡ Try Demo Scan',
      yourField: 'Your Field',
      currentWeather: 'Current Weather',
      humidity: 'Humidity',
      rainChance: 'Rain Chance',
      windSpeed: 'Wind',
      latestScan: 'Latest Scan',
      recommendedAction: 'Recommended Action',
      nextSafeWindow: 'Next Safe Window',
      
      // Step wizard
      step1Title: 'Step 1 — Select Crop',
      step2Title: 'Step 2 — Upload Photo',
      step3Title: 'Step 3 — Field Context',
      step4Title: 'Step 4 — Analyzing...',
      
      dragDrop: 'Drag and drop leaf photo here',
      orBrowse: 'or browse from device / take camera photo',
      samplePhotos: 'Or tap a sample demo leaf:',
      
      cropAge: 'Crop Age (Days / Stage)',
      affectedArea: 'Area Affected',
      symptomsNoticed: 'Symptoms Noticed',
      irrigationStatus: 'Irrigation Status',
      previousTreatment: 'Previous Treatment (if any)',
      analyzeNow: '🔍 Analyze Crop Health',
      
      // Results
      likelyDiagnosis: 'Likely Diagnosis',
      confidence: 'AI Confidence',
      severity: 'Severity',
      whyWeThinkThis: 'Why We Think This (Detected Symptoms)',
      possibleCauses: 'Possible Causes',
      alternativeDiagnoses: 'Possible Alternative Diagnoses',
      whatShouldYouDo: 'What Should You Do?',
      immediateAction: '1. Immediate Physical Action',
      chemicalTreatment: '2. Recommended Treatment Protocol',
      activeIngredient: 'Active Ingredient',
      dosage: 'Dosage',
      waitingPeriod: 'Pre-Harvest Interval (PHI)',
      safetyPrecautions: 'Safety & PPE Precautions',
      
      // Weather timing
      treatmentTiming: '🌦 Treatment Timing Window',
      doNotSprayNow: '❌ Avoid Spraying Right Now',
      sprayAllowed: '✅ Safe to Spray Now',
      recommendedWindow: 'Recommended Spray Window',
      
      // Disclaimers
      aiDisclaimer: '⚠ This is an AI-assisted assessment. Consult a local agronomic expert or approved product label before applying chemicals.',
      lowConfidenceWarning: '⚠ Low confidence assessment — please consult an extension officer before treatment.',
      
      // Buttons & Actions
      saveScan: '💾 Save Advisory',
      shareAdvisory: '📲 Share Advisory',
      downloadAdvisory: '📥 Download Advisory',
      retakePhoto: '📷 Scan Another Leaf',
      changeLocation: 'Location',
      
      // Alerts
      rainAlertTitle: '🌧 Heavy Rain Expected',
      rainAlertDesc: 'Avoid spraying today. Rain likely within 4 hours.',
      diseaseAlertTitle: '🐛 High Disease Outbreak Risk',
      diseaseAlertDesc: 'Relative humidity > 78%. Monitor crops closely for fungal spotting.',
      heatAlertTitle: '🌡 High Heat Stress',
      heatAlertDesc: 'Temperature above 34°C. Irrigate early morning to protect crops.'
    },
    
    TE: {
      appName: 'క్రాప్‌గార్డ్ AI',
      tagline: 'సమస్యను గుర్తించండి. ఏమి చేయాలో తెలుసుకోండి. సరైన సమయంలో స్పందించండి.',
      dashboard: 'డ్యాష్‌బోర్డ్',
      scanCrop: '📷 నా పంటను స్కాన్ చేయండి',
      alerts: 'పంట హెచ్చరికలు',
      history: 'స్కాన్ చరిత్ర',
      tryDemo: '⚡ డెమో స్కాన్ చేయండి',
      yourField: 'మీ పొలం',
      currentWeather: 'ప్రస్తుత వాతావరణం',
      humidity: 'తేమ',
      rainChance: 'వర్షాపాతం అవకాశం',
      windSpeed: 'గాలి వేగం',
      latestScan: 'ఇటీవలి స్కాన్',
      recommendedAction: 'సిఫార్సు చేసిన చర్య',
      nextSafeWindow: 'తరువాత సురక్షితమైన సమయం',
      
      // Step wizard
      step1Title: 'దశ 1 — పంటను ఎంచుకోండి',
      step2Title: 'దశ 2 — ఫోటోను అప్‌లోడ్ చేయండి',
      step3Title: 'దశ 3 — పొలం సమాచారం',
      step4Title: 'దశ 4 — విశ్లేషిస్తోంది...',
      
      dragDrop: 'ఇక్కడ ఆకు ఫోటోను డ్రాప్ చేయండి',
      orBrowse: 'లేదా కెమెరా నుండి ఫోటో తీయండి',
      samplePhotos: 'లేదా నమూనా ఫోటోను తాకండి:',
      
      cropAge: 'పంట వయస్సు (రోజులు)',
      affectedArea: 'ప్రభావిత ప్రాంతం',
      symptomsNoticed: 'గమనించిన లక్షణాలు',
      irrigationStatus: 'నీటి పారుదల పరిస్థితి',
      previousTreatment: 'మునుపటి చికిత్స',
      analyzeNow: '🔍 పంట ఆరోగ్యాన్ని విశ్లేషించండి',
      
      // Results
      likelyDiagnosis: 'సాధ్యమైన వ్యాధి గుర్తింపు',
      confidence: 'AI నమ్మకం శాతం',
      severity: 'తీవ్రత',
      whyWeThinkThis: 'మేము ఎందుకు భావిస్తున్నాము (గుర్తించిన లక్షణాలు)',
      possibleCauses: 'సాధ్యమయ్యే కారణాలు',
      alternativeDiagnoses: 'ఇతర ప్రత్యామ్నాయాలు',
      whatShouldYouDo: 'మీరు ఏమి చేయాలి?',
      immediateAction: '1. తక్షణ భౌతిక చర్య',
      chemicalTreatment: '2. సిఫార్సు చేసిన చికిత్స విధానం',
      activeIngredient: 'సక్రియ పదార్ధం (Active Ingredient)',
      dosage: 'మోతాదు (Dosage)',
      waitingPeriod: 'పంట కోత వ్యవధి (PHI)',
      safetyPrecautions: 'రక్షణ మరియు ముందస్తు జాగ్రత్తలు',
      
      // Weather timing
      treatmentTiming: '🌦 మందులు పిచికారీ చేయడానికి సరైన సమయం',
      doNotSprayNow: '❌ ఇప్పుడు పిచికారీ చేయవద్దు',
      sprayAllowed: '✅ ఇప్పుడు పిచికారీ చేయడం సురక్షితం',
      recommendedWindow: 'సిఫార్సు చేసిన సమయ పరిధి',
      
      // Disclaimers
      aiDisclaimer: '⚠ ఇది AI సహాయక అంచనా. రసాయనాలు వాడే ముందు స్థానిక వ్యవసాయ నిపుణుడిని సంప్రదించండి.',
      lowConfidenceWarning: '⚠ తక్కువ నమ్మక శాతం అంచనా — చికిత్సకు ముందు విస్తరణాధికారిని సంప్రదించండి.',
      
      // Buttons & Actions
      saveScan: '💾 సలహాను సేవ్ చేయండి',
      shareAdvisory: '📲 సలహాను షేర్ చేయండి',
      downloadAdvisory: '📥 సలహాను డౌన్‌లోడ్ చేయండి',
      retakePhoto: '📷 మరొక ఆకును స్కాన్ చేయండి',
      changeLocation: 'ప్రాంతం',
      
      // Alerts
      rainAlertTitle: '🌧 భారీ వర్ష సూచన',
      rainAlertDesc: 'ఈ రోజు మందులు పిచికారీ చేయవద్దు. 4 గంటల్లో వర్షం పడే అవకాశం ఉంది.',
      diseaseAlertTitle: '🐛 తెగుళ్ల వ్యాప్తి ముప్పు ఎక్కువ',
      diseaseAlertDesc: 'తేమ 78% కంటే ఎక్కువ ఉంది. శిలీంధ్ర మచ్చల కోసం పంటను నిశితంగా పరిశీలించండి.',
      heatAlertTitle: '🌡 అధిక ఉష్ణోగ్రత ఒత్తిడి',
      heatAlertDesc: 'ఉష్ణోగ్రత 34°C కంటే ఎక్కువ ఉంది. పంటను రక్షించడానికి ఉదయమే నీరు అందించండి.'
    }
  };

  let currentLang = localStorage.getItem('cropguard_lang') || window.CROP_GUARD_CONFIG.DEFAULT_LANGUAGE;

  window.i18n = {
    getLanguage: () => currentLang,
    setLanguage: (lang) => {
      if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('cropguard_lang', lang);
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
      }
    },
    t: (key) => {
      const dict = translations[currentLang] || translations.EN;
      return dict[key] || translations.EN[key] || key;
    }
  };
})();

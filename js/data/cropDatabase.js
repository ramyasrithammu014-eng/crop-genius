/* CropGuard AI - Agronomic Disease & Treatment Database */

window.CROP_DATABASE = {
  // RICE DISEASES
  rice: [
    {
      id: 'rice_blast',
      name: 'Rice Blast (Magnaporthe oryzae)',
      crop: 'Rice',
      category: 'Fungal',
      typicalConfidence: 91,
      severity: 'moderate', // 'high', 'moderate', 'low'
      symptoms: [
        'Spindle-shaped lesions with pointed ends on leaves',
        'Brown margins with grayish white center',
        'Lesions enlarge and coalesce causing leaf desiccation',
        'Symptoms accelerated by high relative humidity (>80%)'
      ],
      causes: [
        'High air humidity (>80%) combined with leaf wetness',
        'Excessive nitrogenous fertilizer application',
        'Temperatures between 20°C and 28°C'
      ],
      alternativePossibilities: ['Brown Spot', 'Bacterial Leaf Blight'],
      physicalControl: [
        'Remove severely infected leaves and burn/bury them away from field',
        'Maintain balanced nitrogen fertilization; avoid excess dose',
        'Ensure proper field drainage to avoid continuous waterlogging'
      ],
      treatments: [
        {
          name: 'Tricyclazole 75% WP',
          activeIngredient: 'Tricyclazole',
          dosage: '0.6 g per liter of water (120 g per acre in 200L water)',
          applicationMethod: 'Foliar spray using high-volume knapsack sprayer',
          frequency: '1-2 sprays at 12-15 day intervals',
          safetyPrecautions: 'Wear gloves and protective mask. Keep livestock out of field for 24 hours.',
          phiDays: 21, // Pre-Harvest Interval in days
          cropStageRestriction: 'Avoid spraying during full bloom/flowering to protect pollinators.'
        },
        {
          name: 'Isoprothiolane 40% EC',
          activeIngredient: 'Isoprothiolane',
          dosage: '1.5 ml per liter of water (300 ml per acre)',
          applicationMethod: 'Foliar spray when initial leaf spots appear',
          frequency: 'Single application on early detection',
          safetyPrecautions: 'Harmful if swallowed or inhaled. Wear full protective suit.',
          phiDays: 30,
          cropStageRestriction: 'Do not apply within 30 days of harvest.'
        }
      ],
      weatherVulnerability: {
        rainSensitive: true,     // Washoff hazard if rain within 3 hours
        windDriftHazard: true,   // High wind causes spray drift
        minDryHours: 3
      }
    },
    {
      id: 'rice_brown_spot',
      name: 'Brown Spot (Bipolaris oryzae)',
      crop: 'Rice',
      category: 'Fungal',
      typicalConfidence: 87,
      severity: 'moderate',
      symptoms: [
        'Circular to oval dark brown spots on leaves',
        'Yellow halo surrounding brownish oval lesions',
        'Premature yellowing and drying of leaves'
      ],
      causes: [
        'Potassium or soil nutrient deficiency',
        'Drought stress followed by high humidity'
      ],
      alternativePossibilities: ['Rice Blast', 'Narrow Brown Leaf Spot'],
      physicalControl: [
        'Apply recommended potassic fertilizers (MOP)',
        'Ensure proper irrigation and field moisture balance'
      ],
      treatments: [
        {
          name: 'Mancozeb 75% WP',
          activeIngredient: 'Mancozeb',
          dosage: '2.0 g per liter of water (400 g per acre)',
          applicationMethod: 'Foliar spray upon first symptom notice',
          frequency: 'Repeat after 10-14 days if wet weather persists',
          safetyPrecautions: 'Avoid contact with eyes and skin. Wash hands thoroughly.',
          phiDays: 25,
          cropStageRestriction: 'Safe for tillering to panicle initiation stage.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 4 }
    }
  ],

  // TOMATO DISEASES
  tomato: [
    {
      id: 'tomato_late_blight',
      name: 'Late Blight (Phytophthora infestans)',
      crop: 'Tomato',
      category: 'Oomycete / Fungal-like',
      typicalConfidence: 94,
      severity: 'high',
      symptoms: [
        'Large, water-soaked dark gray/brown spots on leaves',
        'White fuzzy mold growth on leaf undersides under high moisture',
        'Rapid collapse and browning of foliage and stem lesions'
      ],
      causes: [
        'Cool, wet weather (15°C–22°C with high humidity)',
        'Prolonged leaf wetness from rain or overhead irrigation'
      ],
      alternativePossibilities: ['Early Blight', 'Septoria Leaf Spot'],
      physicalControl: [
        'Prune lower leaves close to soil surface to increase airflow',
        'Avoid overhead sprinkler irrigation; use drip irrigation',
        'Destroy infected plant debris immediately'
      ],
      treatments: [
        {
          name: 'Metalaxyl 8% + Mancozeb 64% WP',
          activeIngredient: 'Metalaxyl + Mancozeb',
          dosage: '2.5 g per liter of water (500 g per acre in 200L water)',
          applicationMethod: 'Thorough coverage spray on upper and lower leaf surfaces',
          frequency: 'Apply at 7-10 day intervals during cool damp weather',
          safetyPrecautions: 'Toxic to aquatic life. Do not spray near water bodies. Wear goggles & gloves.',
          phiDays: 14,
          cropStageRestriction: 'Do not apply within 14 days of picking tomatoes.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 4 }
    },
    {
      id: 'tomato_leaf_curl',
      name: 'Tomato Leaf Curl Virus (ToLCV)',
      crop: 'Tomato',
      category: 'Viral',
      typicalConfidence: 89,
      severity: 'high',
      symptoms: [
        'Upward curling and puckering of leaves',
        'Yellowing of leaf margins and stunted plant growth',
        'Flower drop and poor fruit set'
      ],
      causes: [
        'Transmitted by Whiteflies (Bemisia tabaci)',
        'Dry hot weather favoring whitefly population build-up'
      ],
      alternativePossibilities: ['Nutrient Deficiency', 'Spider Mite Damage'],
      physicalControl: [
        'Install yellow sticky traps (15-20 traps per acre) to catch whiteflies',
        'Remove virus-infected plants immediately to prevent field spread',
        'Use insect barrier nets over nursery beds'
      ],
      treatments: [
        {
          name: 'Imidacloprid 17.8% SL (Vector Control)',
          activeIngredient: 'Imidacloprid',
          dosage: '0.5 ml per liter of water (100 ml per acre)',
          applicationMethod: 'Foliar spray targeting undersides of leaves where whiteflies hide',
          frequency: 'Single spray on early whitefly detection',
          safetyPrecautions: 'Highly toxic to bees. Spray only during late evening when bees are inactive.',
          phiDays: 21,
          cropStageRestriction: 'Do not spray during full flowering peak.'
        }
      ],
      weatherVulnerability: { rainSensitive: false, windDriftHazard: true, minDryHours: 2 }
    }
  ],

  // COTTON DISEASES
  cotton: [
    {
      id: 'cotton_leaf_curl',
      name: 'Cotton Leaf Curl Virus (CLCuV)',
      crop: 'Cotton',
      category: 'Viral',
      typicalConfidence: 90,
      severity: 'high',
      symptoms: [
        'Upward and downward curling of leaf margins',
        'Thickening of leaf veins and enation (leaf-like outgrowths) underneath',
        'Stunting of plant height and reduction in boll formation'
      ],
      causes: [
        'Whitefly vector transmission under warm conditions',
        'Continuous monoculture of susceptible varieties'
      ],
      alternativePossibilities: ['Aphid Attack', 'Magnesium Deficiency'],
      physicalControl: [
        'Eradicate weed hosts around field margins',
        'Set up yellow sticky traps to monitor whitefly vector movement'
      ],
      treatments: [
        {
          name: 'Diafenthiuron 50% WP',
          activeIngredient: 'Diafenthiuron',
          dosage: '1.2 g per liter of water (240 g per acre)',
          applicationMethod: 'Foliar spray covering leaf canopy',
          frequency: 'Apply when whitefly population exceeds 5 per leaf',
          safetyPrecautions: 'Wear protective coveralls and face shield during mixing.',
          phiDays: 30,
          cropStageRestriction: 'Safe during vegetative and squaring stages.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 3 }
    }
  ],

  // MAIZE DISEASES
  maize: [
    {
      id: 'maize_rust',
      name: 'Common Rust (Puccinia sorghi)',
      crop: 'Maize',
      category: 'Fungal',
      typicalConfidence: 92,
      severity: 'moderate',
      symptoms: [
        'Small, powdery golden-brown to cinnamon-red pustules on both leaf surfaces',
        'Pustules rupture releasing rusty spores',
        'Severe infection leads to leaf necrosis and early drying'
      ],
      causes: [
        'High humidity (>90%) with moderate temperatures (16°C–25°C)',
        'Wind-borne spores from surrounding fields'
      ],
      alternativePossibilities: ['Southern Rust', 'Gray Leaf Spot'],
      physicalControl: [
        'Plant rust-resistant hybrid varieties',
        'Destroy volunteer corn plants and crop residues after harvest'
      ],
      treatments: [
        {
          name: 'Propiconazole 25% EC',
          activeIngredient: 'Propiconazole',
          dosage: '1.0 ml per liter of water (200 ml per acre)',
          applicationMethod: 'Spray at initial appearance of pustules on lower leaves',
          frequency: 'Repeat after 14 days if humid conditions persist',
          safetyPrecautions: 'Irritating to eyes and skin. Use goggles and rubber gloves.',
          phiDays: 30,
          cropStageRestriction: 'Apply before tasseling stage for maximum efficacy.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 3 }
    }
  ],

  // CHILLI DISEASES
  chilli: [
    {
      id: 'chilli_anthracnose',
      name: 'Chilli Anthracnose / Dieback (Colletotrichum capsici)',
      crop: 'Chilli',
      category: 'Fungal',
      typicalConfidence: 89,
      severity: 'high',
      symptoms: [
        'Dark circular sunken spots on green and ripe chilli fruits',
        'Black concentric rings with acervuli (fungal fruiting bodies)',
        'Dieback of twigs starting from tip downwards'
      ],
      causes: [
        'High relative humidity (>80%) and splashing rain droplets',
        'Dense crop planting with poor aeration'
      ],
      alternativePossibilities: ['Fruit Rot', 'Bacterial Soft Rot'],
      physicalControl: [
        'Collect and burn infected twigs and rotten fruits',
        'Provide wider spacing between plants for good sun exposure'
      ],
      treatments: [
        {
          name: 'Azoxystrobin 23% SC',
          activeIngredient: 'Azoxystrobin',
          dosage: '1.0 ml per liter of water (200 ml per acre)',
          applicationMethod: 'Foliar spray targeting fruit clusters and growing tips',
          frequency: 'Apply twice at 10-day intervals',
          safetyPrecautions: 'Do not allow spray drift to reach nearby apple orchards.',
          phiDays: 7,
          cropStageRestriction: 'Very low PHI of 7 days; suitable during picking season.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 4 }
    }
  ],

  // GROUNDNUT DISEASES
  groundnut: [
    {
      id: 'groundnut_tikka',
      name: 'Tikka Leaf Spot (Cercospora arachidicola)',
      crop: 'Groundnut',
      category: 'Fungal',
      typicalConfidence: 91,
      severity: 'moderate',
      symptoms: [
        'Circular reddish-brown to black spots on leaves',
        'Yellow halo around leaf spots leading to premature leaf drop',
        'Loss of photosynthetic leaf area impairing pod development'
      ],
      causes: [
        'Warm, moist conditions (25°C–30°C with frequent rain/dew)',
        'Continuous groundnut cropping without crop rotation'
      ],
      alternativePossibilities: ['Rust', 'Alternaria Leaf Spot'],
      physicalControl: [
        'Adopt crop rotation with cereals like sorghum or maize',
        'Destroy infected crop stubble post-harvest'
      ],
      treatments: [
        {
          name: 'Tebuconazole 25.9% EC',
          activeIngredient: 'Tebuconazole',
          dosage: '1.25 ml per liter of water (250 ml per acre)',
          applicationMethod: 'Foliar spray at 35-40 days after sowing',
          frequency: 'Repeat after 15 days if rainfall continues',
          safetyPrecautions: 'Wear mask and long sleeves. Wash spray equipment after use.',
          phiDays: 30,
          cropStageRestriction: 'Apply during pegging and pod initiation stages.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 3 }
    }
  ],

  // WHEAT DISEASES
  wheat: [
    {
      id: 'wheat_yellow_rust',
      name: 'Yellow Stripe Rust (Puccinia striiformis)',
      crop: 'Wheat',
      category: 'Fungal',
      typicalConfidence: 93,
      severity: 'high',
      symptoms: [
        'Bright yellow powdery pustules arranged in linear stripes on leaves',
        'Leaves dry up and turn brown as rust progresses',
        'Severe reduction in grain filling and yield'
      ],
      causes: [
        'Cool, humid weather (10°C–15°C with dew or light drizzle)',
        'Airborne spore transport from hilly regions'
      ],
      alternativePossibilities: ['Brown Rust', 'Powdery Mildew'],
      physicalControl: [
        'Sow rust-tolerant wheat varieties recommended for your zone',
        'Monitor lower leaves early in cool winter months'
      ],
      treatments: [
        {
          name: 'Tebuconazole 50% + Trifloxystrobin 25% WG',
          activeIngredient: 'Tebuconazole + Trifloxystrobin',
          dosage: '0.6 g per liter of water (120 g per acre)',
          applicationMethod: 'High volume foliar spray ensuring leaf coverage',
          frequency: 'Single application on first yellow stripe notice',
          safetyPrecautions: 'Avoid inhalation of dry powder during tank mixing.',
          phiDays: 35,
          cropStageRestriction: 'Apply at booting or early flag leaf stage.'
        }
      ],
      weatherVulnerability: { rainSensitive: true, windDriftHazard: true, minDryHours: 3 }
    }
  ]
};

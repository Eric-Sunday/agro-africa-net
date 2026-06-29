// ============================================================
// Agro Africa Net -- Dream-to-Role Mapper Engine
// Rule-based keyword matching -> career roadmap
// ============================================================

const CAREER_RULES = [
  {
    keywords: ['hydroponic', 'hydroponics', 'soilless', 'indoor farm', 'vertical farm', 'controlled environment'],
    title: 'Hydroponic Farm Manager',
    icon: '🌿',
    color: '#1b4332',
    skills: [
      { level: 'Foundation',   label: 'Plant Physiology and Nutrient Management',               duration: '3 months' },
      { level: 'Intermediate', label: 'Hydroponic System Design (NFT, DWC, Kratky)',             duration: '4 months' },
      { level: 'Intermediate', label: 'Climate Control and LED Lighting Systems',                duration: '3 months' },
      { level: 'Advanced',     label: 'Commercial Scale Operations and Yield Optimization',      duration: '5 months' },
      { level: 'Advanced',     label: 'Business Management and Supply Chain',                    duration: '3 months' },
    ],
    badges: [
      { id: 'badge-hydro-1', label: 'Hydroponic Grower',                icon: '🌱', color: '#2d6a4f' },
      { id: 'badge-hydro-2', label: 'Controlled Environment Specialist', icon: '🏭', color: '#40916c' },
      { id: 'badge-gap',     label: 'GAP Certified',                    icon: '✅', color: '#52b788' },
    ],
    jobKeywords: ['farm manager', 'greenhouse', 'agronomy'],
  },
  {
    keywords: ['aquaculture', 'fish farm', 'shrimp', 'aquaponics', 'tilapia', 'catfish', 'precision aquaculture'],
    title: 'Precision Aquaculture Specialist',
    icon: '🐟',
    color: '#0d3b6e',
    skills: [
      { level: 'Foundation',   label: 'Fish Biology and Water Quality Management',          duration: '3 months' },
      { level: 'Foundation',   label: 'Aquatic Nutrition and Feed Management',              duration: '2 months' },
      { level: 'Intermediate', label: 'Recirculating Aquaculture Systems (RAS)',            duration: '4 months' },
      { level: 'Intermediate', label: 'Disease Prevention and Biosecurity Protocols',       duration: '3 months' },
      { level: 'Advanced',     label: 'IoT Sensors and Data Analytics for Fish Farming',   duration: '4 months' },
    ],
    badges: [
      { id: 'badge-aqua-1', label: 'Aquaculture Technician',   icon: '🐠', color: '#1a6a8a' },
      { id: 'badge-aqua-2', label: 'Precision Farming Analyst', icon: '📊', color: '#2d6a4f' },
    ],
    jobKeywords: ['irrigation', 'technician', 'consultant'],
  },
  {
    keywords: ['soil', 'soil health', 'soil pathology', 'land restoration', 'erosion', 'composting', 'soil science'],
    title: 'Soil Health and Land Restoration Scientist',
    icon: '🌍',
    color: '#5c3317',
    skills: [
      { level: 'Foundation',   label: 'Soil Chemistry, Biology and Microbiology',           duration: '4 months' },
      { level: 'Foundation',   label: 'Soil Sampling, Testing and Analysis Methods',        duration: '2 months' },
      { level: 'Intermediate', label: 'Organic Matter Management and Composting',           duration: '3 months' },
      { level: 'Intermediate', label: 'Soil Pathogen Identification and Treatment',         duration: '4 months' },
      { level: 'Advanced',     label: 'GIS Mapping and Land Use Planning',                  duration: '5 months' },
    ],
    badges: [
      { id: 'badge-soil-1', label: 'Soil Scientist',         icon: '🔬', color: '#5c3317' },
      { id: 'badge-soil-2', label: 'Land Restoration Expert', icon: '🌱', color: '#2d6a4f' },
    ],
    jobKeywords: ['agronomy', 'consultant', 'farm manager'],
  },
  {
    keywords: ['greenhouse', 'glass house', 'tunnel farming', 'greenhouse agronomy', 'protected agriculture'],
    title: 'Greenhouse Agronomy Manager',
    icon: '🏡',
    color: '#2d6a4f',
    skills: [
      { level: 'Foundation',   label: 'Greenhouse Structure Design and Climate Control',           duration: '3 months' },
      { level: 'Foundation',   label: 'Crop Selection for Protected Environments',                 duration: '2 months' },
      { level: 'Intermediate', label: 'Integrated Pest Management (IPM) in Greenhouses',          duration: '3 months' },
      { level: 'Intermediate', label: 'Irrigation Scheduling and Fertigation',                     duration: '3 months' },
      { level: 'Advanced',     label: 'Commercial Greenhouse Business Operations',                 duration: '4 months' },
    ],
    badges: [
      { id: 'badge-gh-1', label: 'Greenhouse Specialist', icon: '🌿', color: '#2d6a4f' },
      { id: 'badge-gh-2', label: 'IPM Certified',         icon: '🛡', color: '#40916c' },
      { id: 'badge-gap',  label: 'GAP Certified',         icon: '✅', color: '#52b788' },
    ],
    jobKeywords: ['farm manager', 'agronomy', 'greenhouse'],
  },
  {
    keywords: ['organic', 'organic farming', 'natural farming', 'permaculture', 'biodynamic'],
    title: 'Organic Farming and Permaculture Expert',
    icon: '🌾',
    color: '#40916c',
    skills: [
      { level: 'Foundation',   label: 'Organic Certification Standards and Principles',      duration: '2 months' },
      { level: 'Foundation',   label: 'Natural Pest Control and Companion Planting',         duration: '3 months' },
      { level: 'Intermediate', label: 'Permaculture Design Certificate (PDC)',               duration: '4 months' },
      { level: 'Intermediate', label: 'Biodynamic Farming Practices',                        duration: '3 months' },
      { level: 'Advanced',     label: 'Organic Market Access and Export Compliance',         duration: '4 months' },
    ],
    badges: [
      { id: 'badge-org-1',  label: 'Organic Certified Farmer', icon: '🌿', color: '#40916c' },
      { id: 'badge-perm-1', label: 'Permaculture Designer',    icon: '♻', color: '#52b788' },
    ],
    jobKeywords: ['farm manager', 'agronomy', 'consultant'],
  },
  {
    keywords: ['drone', 'precision farming', 'agri-tech', 'agtech', 'smart farming', 'precision agriculture', 'satellite'],
    title: 'AgriTech and Precision Farming Consultant',
    icon: '🛸',
    color: '#1b4332',
    skills: [
      { level: 'Foundation',   label: 'Remote Sensing and Satellite Imagery Analysis',          duration: '3 months' },
      { level: 'Foundation',   label: 'Drone Piloting and Agricultural Surveying',              duration: '2 months' },
      { level: 'Intermediate', label: 'Variable Rate Technology (VRT) and GPS Guidance',        duration: '3 months' },
      { level: 'Intermediate', label: 'Farm Management Information Systems (FMIS)',             duration: '4 months' },
      { level: 'Advanced',     label: 'AI and Machine Learning in Crop Prediction',             duration: '5 months' },
    ],
    badges: [
      { id: 'badge-drone-1',     label: 'Certified Agri-Drone Pilot',    icon: '🛸', color: '#1b4332' },
      { id: 'badge-precision-1', label: 'Precision Farming Specialist',  icon: '📡', color: '#2d6a4f' },
    ],
    jobKeywords: ['consultant', 'farm manager', 'technician'],
  },
];

const DEFAULT_RULE = {
  title: 'Agricultural Professional',
  icon: '🌱',
  color: '#2d6a4f',
  skills: [
    { level: 'Foundation',   label: 'Introduction to Agronomy and Crop Science',             duration: '3 months' },
    { level: 'Foundation',   label: 'Farm Safety and Good Agricultural Practices (GAP)',     duration: '2 months' },
    { level: 'Intermediate', label: 'Soil Fertility and Fertilizer Management',              duration: '3 months' },
    { level: 'Intermediate', label: 'Water Management and Irrigation Techniques',           duration: '3 months' },
    { level: 'Advanced',     label: 'Farm Business Management and Market Linkages',         duration: '4 months' },
  ],
  badges: [
    { id: 'badge-agro-1', label: 'Agricultural Professional', icon: '🌾', color: '#2d6a4f' },
    { id: 'badge-gap',    label: 'GAP Certified',             icon: '✅', color: '#52b788' },
  ],
  jobKeywords: ['farm manager', 'agronomy', 'consultant'],
};

export function mapDreamToRole(dreamText, allJobs) {
  if (!dreamText || dreamText.trim().length < 3) return null;

  var lower    = dreamText.toLowerCase();
  var bestRule = null;
  var bestScore = 0;

  for (var i = 0; i < CAREER_RULES.length; i++) {
    var rule  = CAREER_RULES[i];
    var score = rule.keywords.filter(function(kw) { return lower.indexOf(kw) !== -1; }).length;
    if (score > bestScore) {
      bestScore = score;
      bestRule  = rule;
    }
  }

  var rule = bestRule || DEFAULT_RULE;

  var matchingJobs = (allJobs || []).filter(function(job) {
    var jobText = ((job.title || '') + ' ' + (job.tags || []).join(' ')).toLowerCase();
    return rule.jobKeywords.some(function(kw) { return jobText.indexOf(kw) !== -1; });
  }).slice(0, 2);

  if (matchingJobs.length < 2) {
    matchingJobs.push({
      id: 'synthetic-job-1',
      title: rule.title + ' (Entry Level)',
      company: 'AgroNet Partner Farm',
      location: 'Various Locations, Africa',
      type: 'Full-Time',
      salary: 'N150,000 - N250,000/month',
      tags: rule.jobKeywords,
    });
  }
  if (matchingJobs.length < 2) {
    matchingJobs.push({
      id: 'synthetic-job-2',
      title: 'Junior ' + rule.title,
      company: 'SaharaGrow International',
      location: 'Remote / Field-Based, Africa',
      type: 'Contract',
      salary: 'N120,000 - N200,000/month',
      tags: rule.jobKeywords,
    });
  }

  return {
    title: rule.title,
    icon:  rule.icon,
    color: rule.color,
    skills: rule.skills,
    badges: rule.badges,
    matchingJobs: matchingJobs.slice(0, 2),
  };
}

// ============================================================
// Agro Africa Net -- Mock Database
// Three user roles:
//   1. Agribusiness_Employer
//   2. Job_Seeker
//   3. Field_Evangelist
// ============================================================

export const USER_ROLES = {
  AGRIBUSINESS_EMPLOYER: 'Agribusiness_Employer',
  JOB_SEEKER: 'Job_Seeker',
  FIELD_EVANGELIST: 'Field_Evangelist',
};

export const ROLE_META = {
  Agribusiness_Employer: {
    label: 'Agribusiness Employer',
    icon: '\uD83C\uDF3E',
    color: '#2d6a4f',
    description: 'Post jobs, find skilled agri-workers, and grow your agribusiness network across Africa.',
    benefits: [
      'Post unlimited job listings',
      'Access verified field workers',
      'Manage applications in one place',
      'Connect with extension agents',
    ],
  },
  Job_Seeker: {
    label: 'Job Seeker',
    icon: '\uD83D\uDC68\u200D\uD83C\uDF3E',
    color: '#40916c',
    description: 'Discover farming jobs, agri-tech roles, and training opportunities near you.',
    benefits: [
      'Browse 1,000+ agri job listings',
      'Get matched by skill and location',
      'Access free agri training courses',
      'Build a verified skills profile',
    ],
  },
  Field_Evangelist: {
    label: 'Field Evangelist',
    icon: '\uD83D\uDCE1',
    color: '#52b788',
    description: 'Share knowledge, train farmers, and champion sustainable agricultural practices.',
    benefits: [
      'Publish agri content and guides',
      'Host workshops and webinars',
      'Earn recognition and badges',
      'Reach thousands of farmers',
    ],
  },
};

export const mockJobs = [
  {
    id: 'job-001',
    title: 'Farm Manager',
    company: 'GreenFields Nigeria Ltd',
    location: 'Ogun State, Nigeria',
    type: 'Full-Time',
    salary: 'N180,000/month',
    postedAt: '2024-06-01',
    tags: ['Crop Production', 'Team Management', 'Irrigation'],
  },
  {
    id: 'job-002',
    title: 'Agronomy Consultant',
    company: 'SaharaGrow Farms',
    location: 'Kano, Nigeria',
    type: 'Contract',
    salary: 'N250,000/project',
    postedAt: '2024-06-10',
    tags: ['Soil Science', 'Crop Advisory', 'Field Research'],
  },
  {
    id: 'job-003',
    title: 'Irrigation Technician',
    company: 'AquaFarm Ghana',
    location: 'Kumasi, Ghana',
    type: 'Full-Time',
    salary: 'GH3,500/month',
    postedAt: '2024-06-12',
    tags: ['Drip Irrigation', 'Pump Systems', 'Maintenance'],
  },
];

export const mockStats = {
  totalUsers: 12480,
  employers: 1340,
  jobSeekers: 9200,
  fieldEvangelists: 1940,
  totalJobs: 3870,
  countriesActive: 18,
  trainingsAvailable: 210,
};

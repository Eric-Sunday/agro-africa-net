import { createContext, useContext, useState } from 'react';
import { mockJobs } from '../data/mockDatabase';

const AppContext = createContext(null);

const INITIAL_PROFILE = {
  name: 'Kwame Asante',
  email: 'kwame.asante@gmail.com',
  role: 'Job_Seeker',
  bio: 'Passionate agronomist with 3 years of experience in sustainable crop production, soil management, and precision farming techniques across West Africa.',
  location: 'Accra, Ghana',
  skills: ['Crop Management', 'Irrigation', 'Agronomy', 'Soil Science'],
  certificates: [],
  badges: [],
};

const INITIAL_POSTS = [
  {
    id: 'post-001',
    author: 'Fatima Al-Hassan',
    role: 'Field_Evangelist',
    location: 'Nairobi, Kenya',
    timestamp: '2 hours ago',
    text: 'Just completed a soil health workshop with 40 smallholder farmers in Machakos County. The excitement on their faces when they saw healthy earthworm populations in their soil -- priceless!',
    likes: 34,
    comments: 8,
    type: 'text',
  },
  {
    id: 'post-002',
    author: 'Amara Diallo',
    role: 'Agribusiness_Employer',
    location: 'Lagos, Nigeria',
    timestamp: '5 hours ago',
    text: 'We are now hiring! GreenFields Nigeria is looking for experienced Drip Irrigation Technicians for our new 200-hectare tomato farm in Ogun State. Apply on the Job Board!',
    likes: 62,
    comments: 21,
    type: 'text',
  },
  {
    id: 'post-003',
    author: 'Jean-Baptiste Nkurunziza',
    role: 'Job_Seeker',
    location: 'Kigali, Rwanda',
    timestamp: '1 day ago',
    text: 'Looking for opportunities in greenhouse agronomy or precision aquaculture. I hold a BSc in Agricultural Sciences from the University of Rwanda. Open to relocation!',
    likes: 28,
    comments: 14,
    type: 'text',
  },
];

export function AppProvider({ children }) {
  const [jobs, setJobs] = useState(mockJobs);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [badges, setBadges] = useState([]);

  const addJob = (job) => {
    const newJob = {
      ...job,
      id: 'job-' + Date.now(),
      postedAt: new Date().toISOString().split('T')[0],
      postedBy: 'current-user',
    };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  };

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: 'post-' + Date.now(),
      author: profile.name,
      role: profile.role,
      location: profile.location,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const earnBadge = (badge) => {
    setBadges((prev) => {
      if (prev.find((b) => b.id === badge.id)) return prev;
      return [...prev, badge];
    });
    setProfile((prev) => ({
      ...prev,
      badges: prev.badges.find((b) => b.id === badge.id)
        ? prev.badges
        : [...prev.badges, badge],
    }));
  };

  const likePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  return (
    <AppContext.Provider value={{ jobs, profile, posts, badges, addJob, addPost, earnBadge, likePost }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

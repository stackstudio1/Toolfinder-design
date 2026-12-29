export interface UserBadges {
  experience: string;
  workType: string;
  budget: string;
  devices: string;
}

export interface UserGoals {
  mainGoal: string;
  keyTasks: string[];
  preferredOutput: string[];
  preferredTools: string[];
}

export interface UserProfileData {
  fullName: string;
  username: string;
  initials: string;
  avatarUrl: string;
  isVerified: boolean;
  role: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  timezone: string;
  industry: string;
  experienceLevel: string;
  workType: string;
  language: string;
  badges: UserBadges;
  goals: UserGoals;
}

export const DEFAULT_USER_PROFILE: UserProfileData = {
  fullName: 'Alex Kim',
  username: 'alexkim_ai',
  initials: 'AK',
  avatarUrl: '',
  isVerified: true,
  role: 'Senior Full-Stack Product Engineer',
  location: 'San Francisco, CA, USA',
  bio: 'Building AI-assisted web applications and exploring autonomous agent workflows. Focused on developer productivity, UX polish, and scalable web architectures.',
  email: 'alex.kim@devstudio.ai',
  phone: '+1 (415) 890-4421',
  timezone: 'Pacific Time (UTC-8)',
  industry: 'Software & Artificial Intelligence',
  experienceLevel: 'Senior / Lead (8+ yrs)',
  workType: 'Full-Time Remote',
  language: 'English (US)',
  badges: {
    experience: 'Senior (8+ yrs)',
    workType: 'Full-Time Remote',
    budget: '$50 - $200 / mo',
    devices: 'MacBook Pro, iPhone, iPad',
  },
  goals: {
    mainGoal:
      'Accelerate full-stack software development, streamline UI prototyping, and automate repetitive testing and documentation workflows using generative AI.',
    keyTasks: [
      'Coding & Architecture',
      'UI/UX Prototyping',
      'Research & Synthesis',
      'Workflow Automation',
      'Technical Documentation',
    ],
    preferredOutput: [
      'Production TypeScript/React',
      'Structured JSON & APIs',
      'Interactive Prototypes',
      'Technical Specs',
    ],
    preferredTools: [
      'Developer-First APIs',
      'Specialized CLI & IDE Tools',
      'Open Source Models',
      'All-in-One AI Platforms',
    ],
  },
};

const STORAGE_KEY = 'tf_user_profile';

export const loadUserProfile = (): UserProfileData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_USER_PROFILE,
      ...parsed,
      badges: {
        ...DEFAULT_USER_PROFILE.badges,
        ...(parsed.badges || {}),
      },
      goals: {
        ...DEFAULT_USER_PROFILE.goals,
        ...(parsed.goals || {}),
      },
    };
  } catch (e) {
    console.error('Failed to load user profile from storage', e);
    return DEFAULT_USER_PROFILE;
  }
};

export const saveUserProfile = (profile: UserProfileData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save user profile to storage', e);
  }
};

export const computeInitials = (name: string): string => {
  if (!name.trim()) return 'AK';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

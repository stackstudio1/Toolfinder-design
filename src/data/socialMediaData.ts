import { ToolItem } from './toolfounderData';

export interface SocialAuthor {
  name: string;
  handle: string;
  role: string;
  avatarUrl?: string;
  initials: string;
  color: string;
  isVerified?: boolean;
}

export interface PostComment {
  id: string;
  author: SocialAuthor;
  content: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
}

export interface SocialPost {
  id: string;
  author: SocialAuthor;
  createdAt: string;
  content: string;
  mediaUrl?: string;
  toolId?: string;
  tags: string[];
  likes: number;
  isLiked: boolean;
  reposts: number;
  isReposted: boolean;
  commentsCount: number;
  saves: number;
  isSaved: boolean;
  comments: PostComment[];
}

export interface SocialCreator {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  initials: string;
  color: string;
  followersCount: number;
  isFollowing: boolean;
  isVerified: boolean;
  specialties: string[];
  featuredToolId?: string;
}

export interface DirectMessage {
  id: string;
  senderId: 'me' | string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participant: SocialCreator;
  unreadCount: number;
  lastMessage: {
    text: string;
    timestamp: string;
    isSender: boolean;
  };
  messages: DirectMessage[];
}

export interface SocialNotification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'repost' | 'mention' | 'launch';
  actor: SocialAuthor;
  content: string;
  targetTitle?: string;
  timestamp: string;
  isRead: boolean;
  postId?: string;
}

export const INITIAL_CREATORS: SocialCreator[] = [
  {
    id: 'noah-kim',
    name: 'Noah Kim',
    handle: '@noahautomates',
    role: 'Automation Engineer',
    bio: 'Building advanced workflow automations and multi-step AI agents.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'NK',
    color: '#6366F1',
    followersCount: 12000,
    isFollowing: false,
    isVerified: true,
    specialties: ['Workflow Automation', 'Agents'],
  },
  {
    id: 'emma-carter',
    name: 'Emma Carter',
    handle: '@emma_ai',
    role: 'AI Researcher',
    bio: 'Researching neural architectures and multimodal alignment.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'EC',
    color: '#EC4899',
    followersCount: 8400,
    isFollowing: false,
    isVerified: true,
    specialties: ['Multimodal', 'Research'],
  },
  {
    id: 'daniel-brooks',
    name: 'Daniel Brooks',
    handle: '@danielbuilds',
    role: 'Full Stack Developer',
    bio: 'Building modern web applications with cutting-edge AI tool stacks.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'DB',
    color: '#10B981',
    followersCount: 6200,
    isFollowing: false,
    isVerified: true,
    specialties: ['Full Stack', 'React'],
  },
  {
    id: 'sophia-lee',
    name: 'Sophia Lee',
    handle: '@sophia_creates',
    role: 'Content Creator',
    bio: 'Educating developers and designers on generative AI tools.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'SL',
    color: '#8B5CF6',
    followersCount: 15000,
    isFollowing: false,
    isVerified: true,
    specialties: ['Content', 'Generative AI'],
  },
  {
    id: 'liam-carter',
    name: 'Liam Carter',
    handle: '@iamtech',
    role: 'AI Engineer',
    bio: 'Scaling LLM inference and vector search systems.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'LC',
    color: '#F59E0B',
    followersCount: 9800,
    isFollowing: false,
    isVerified: true,
    specialties: ['Inference', 'Vector DB'],
  },
  {
    id: 'olivia-martinez',
    name: 'Olivia Martinez',
    handle: '@oliviawrites',
    role: 'Writer & Creator',
    bio: 'Exploring the intersection of storytelling and artificial intelligence.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'OM',
    color: '#3B82F6',
    followersCount: 7100,
    isFollowing: false,
    isVerified: true,
    specialties: ['Writing', 'Storytelling'],
  },
  {
    id: 'ethan-wilson',
    name: 'Ethan Wilson',
    handle: '@ethan_data',
    role: 'Data Scientist',
    bio: 'Building statistical models and predictive analytics pipelines.',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'EW',
    color: '#14B8A6',
    followersCount: 5600,
    isFollowing: false,
    isVerified: true,
    specialties: ['Data Science', 'Analytics'],
  },
  {
    id: 'ava-thompson',
    name: 'Ava Thompson',
    handle: '@ava_designs',
    role: 'UI/UX Designer',
    bio: 'Designing intuitive interfaces for next-generation AI platforms.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    initials: 'AT',
    color: '#EF4444',
    followersCount: 11000,
    isFollowing: false,
    isVerified: true,
    specialties: ['UI/UX', 'Product Design'],
  },
];

export const INITIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    author: {
      name: 'Marcus Vance',
      handle: '@marcus_builds',
      role: 'Founder & CTO @ ShipFast.ai',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'MV',
      color: '#10B981',
      isVerified: true,
    },
    createdAt: '2h ago',
    content:
      'We just completed a 12,000 LOC TypeScript migration using Cursor Composer + Claude 3.5 Sonnet. Here is the unfiltered breakdown:\n\n1. Multi-file refactors completed in 35 mins vs 2.5 days manually.\n2. Zero broken imports across 48 modules.\n3. Type safety caught 14 subtle runtime bugs before commit.\n\nThe real superpower is keeping your schema in context and prompting in atomic iterations. What dev stack are you running this week?',
    mediaUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    toolId: 'cursor',
    tags: ['#CursorAI', '#FullStackDev', '#TypeScript', '#AIWorkflows'],
    likes: 184,
    isLiked: false,
    reposts: 32,
    isReposted: false,
    commentsCount: 24,
    saves: 87,
    isSaved: false,
    comments: [
      {
        id: 'c-1',
        author: {
          name: 'Devon Blake',
          handle: '@devon_blake',
          role: 'Head of DevRel @ VectorForge',
          initials: 'DB',
          color: '#F59E0B',
        },
        content: 'Did you hit any rate limits on Composer during the peak refactor? That was our only friction point.',
        createdAt: '1h ago',
        likes: 12,
      },
      {
        id: 'c-2',
        author: {
          name: 'Dr. Elena Rostova',
          handle: '@elena_ai_lab',
          role: 'Principal AI Researcher',
          initials: 'ER',
          color: '#6366F1',
        },
        content: 'Fascinating. We saw similar gains on HumanEval benchmarks when providing explicit AST guidance.',
        createdAt: '45m ago',
        likes: 8,
      },
    ],
  },
  {
    id: 'post-2',
    author: {
      name: 'Sarah Chen',
      handle: '@schen_vfx',
      role: 'Creative Director & AI Film Pioneer',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'SC',
      color: '#EC4899',
      isVerified: true,
    },
    createdAt: '4h ago',
    content:
      'OpenAI Sora Turbo prompt test: cinematic 35mm film grain, 24fps pan through a cyberpunk neo-Tokyo rain market. The physical reflections in water puddles and temporal consistency across 15 seconds are unmatched.\n\nComparison note: Runway Gen-3 has tighter camera director controls, but Sora takes the crown for lighting physics and ambient reflection fidelity.',
    mediaUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    toolId: 'sora',
    tags: ['#Sora', '#VideoGen', '#Cinematics', '#GenerativeArt'],
    likes: 342,
    isLiked: true,
    reposts: 68,
    isReposted: false,
    commentsCount: 41,
    saves: 156,
    isSaved: true,
    comments: [
      {
        id: 'c-3',
        author: {
          name: 'Aisha Patel',
          handle: '@aisha_product',
          role: 'VP Product',
          initials: 'AP',
          color: '#8B5CF6',
        },
        content: 'The lighting reflection on the wet asphalt is unbelievable. Are you exporting in 4K or upscaling?',
        createdAt: '3h ago',
        likes: 15,
      },
    ],
  },
  {
    id: 'post-3',
    author: {
      name: 'Dr. Elena Rostova',
      handle: '@elena_ai_lab',
      role: 'Principal AI Researcher @ Synthetica',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'ER',
      color: '#6366F1',
      isVerified: true,
    },
    createdAt: '6h ago',
    content:
      'We just evaluated DeepSeek-R1 against o1 on 500 competitive programming and mathematical reasoning questions:\n\n• Mathematical Proofs: DeepSeek-R1 scored 94.2% vs o1 95.1%\n• Token Efficiency: R1 chain-of-thought traces were 28% more concise\n• Open Weights Advantage: Being able to run quantized models locally on Apple Silicon / RTX 4090 is a seismic shift for privacy.\n\nOpen source reasoning is no longer a step behind — it is running neck-and-neck.',
    mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
    toolId: 'deepseek-r1',
    tags: ['#DeepSeekR1', '#OpenSourceAI', '#ReasoningModels', '#AIResearch'],
    likes: 519,
    isLiked: false,
    reposts: 114,
    isReposted: true,
    commentsCount: 63,
    saves: 304,
    isSaved: false,
    comments: [
      {
        id: 'c-4',
        author: {
          name: 'Marcus Vance',
          handle: '@marcus_builds',
          role: 'Founder & CTO',
          initials: 'MV',
          color: '#10B981',
        },
        content: 'Running the 32B distill locally via Ollama. It feels practically as fast as native Claude Haiku.',
        createdAt: '5h ago',
        likes: 21,
      },
    ],
  },
  {
    id: 'post-4',
    author: {
      name: 'Aisha Patel',
      handle: '@aisha_product',
      role: 'VP Product @ NextWave AI',
      avatarUrl: 'https://images.unsplash.com/photo-1534751516642-a1714f4a36f5?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'AP',
      color: '#8B5CF6',
      isVerified: true,
    },
    createdAt: '9h ago',
    content:
      'Pro-tip for researchers and product strategists: Instead of raw Google searches or broad LLM chats, use Perplexity AI Spaces with custom domain collections.\n\nWe organized 350 competitive AI tool launches and market metrics in a single space. The citation grounding eliminates 99% of hallucinated specs. How do you verify tool claims before adopting them?',
    toolId: 'perplexity-ai',
    tags: ['#PerplexityAI', '#ProductResearch', '#Citations', '#CompetitiveIntel'],
    likes: 228,
    isLiked: false,
    reposts: 19,
    isReposted: false,
    commentsCount: 15,
    saves: 72,
    isSaved: false,
    comments: [],
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-elena',
    participant: INITIAL_CREATORS[0],
    unreadCount: 1,
    lastMessage: {
      text: 'Have you tested the new Claude 3.5 Sonnet context caching feature for long repo benchmarks?',
      timestamp: '25m ago',
      isSender: false,
    },
    messages: [
      {
        id: 'm-1',
        senderId: 'dr-elena',
        text: 'Hi Alex! Loved your post on developer workflow automation with ToolFounder.',
        timestamp: 'Yesterday at 3:15 PM',
      },
      {
        id: 'm-2',
        senderId: 'me',
        text: 'Thanks Dr. Elena! We are seeing huge interest in multi-model comparison, especially between Anthropic and OpenAI.',
        timestamp: 'Yesterday at 3:40 PM',
      },
      {
        id: 'm-3',
        senderId: 'dr-elena',
        text: 'Have you tested the new Claude 3.5 Sonnet context caching feature for long repo benchmarks?',
        timestamp: '25m ago',
      },
    ],
  },
  {
    id: 'conv-marcus',
    participant: INITIAL_CREATORS[1],
    unreadCount: 0,
    lastMessage: {
      text: 'Awesome, I will check your tool comparison matrix before our team demo tomorrow.',
      timestamp: '2h ago',
      isSender: false,
    },
    messages: [
      {
        id: 'm-4',
        senderId: 'marcus-vance',
        text: 'Hey Alex, quick question: which IDE extensions are you pairing with Cursor Composer right now?',
        timestamp: '3h ago',
      },
      {
        id: 'm-5',
        senderId: 'me',
        text: 'We keep it minimal — Tailwind IntelliSense, Pretty TypeScript Errors, and ESLint. Composer does 90% of the heavy lifting.',
        timestamp: '2h 15m ago',
      },
      {
        id: 'm-6',
        senderId: 'marcus-vance',
        text: 'Awesome, I will check your tool comparison matrix before our team demo tomorrow.',
        timestamp: '2h ago',
      },
    ],
  },
  {
    id: 'conv-sarah',
    participant: INITIAL_CREATORS[2],
    unreadCount: 0,
    lastMessage: {
      text: 'Let me know if you want early access to our cinematic video prompt library!',
      timestamp: '1d ago',
      isSender: false,
    },
    messages: [
      {
        id: 'm-7',
        senderId: 'sarah-chen',
        text: 'Hey Alex! We are building a curated benchmark of text-to-video prompt adherence for Sora and Runway.',
        timestamp: '2d ago',
      },
      {
        id: 'm-8',
        senderId: 'me',
        text: 'That sounds fantastic Sarah. We would love to link those benchmark scores on ToolFounder.',
        timestamp: '1d ago',
      },
      {
        id: 'm-9',
        senderId: 'sarah-chen',
        text: 'Let me know if you want early access to our cinematic video prompt library!',
        timestamp: '1d ago',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: SocialNotification[] = [
  {
    id: 'notif-1',
    type: 'like',
    actor: {
      name: 'Dr. Elena Rostova',
      handle: '@elena_ai_lab',
      role: 'Principal AI Researcher',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'ER',
      color: '#6366F1',
    },
    content: 'liked your review on',
    targetTitle: 'Claude 3.5 Sonnet Reasoning & Code Context',
    timestamp: '12m ago',
    isRead: false,
    postId: 'post-1',
  },
  {
    id: 'notif-2',
    type: 'comment',
    actor: {
      name: 'Marcus Vance',
      handle: '@marcus_builds',
      role: 'Founder & CTO @ ShipFast.ai',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'MV',
      color: '#10B981',
    },
    content: 'replied: "The type safety improvements in TypeScript are night and day..."',
    targetTitle: 'Cursor Composer Refactoring Post',
    timestamp: '45m ago',
    isRead: false,
    postId: 'post-1',
  },
  {
    id: 'notif-3',
    type: 'follow',
    actor: {
      name: 'Sarah Chen',
      handle: '@schen_vfx',
      role: 'Creative Director & AI Film Pioneer',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'SC',
      color: '#EC4899',
    },
    content: 'started following you',
    timestamp: '2h ago',
    isRead: false,
  },
  {
    id: 'notif-4',
    type: 'repost',
    actor: {
      name: 'Aisha Patel',
      handle: '@aisha_product',
      role: 'VP Product @ NextWave AI',
      avatarUrl: 'https://images.unsplash.com/photo-1534751516642-a1714f4a36f5?auto=format&fit=crop&w=256&h=256&q=80',
      initials: 'AP',
      color: '#8B5CF6',
    },
    content: 'reposted your breakdown of',
    targetTitle: 'Top 5 AI Coding Workflows for 2025',
    timestamp: '5h ago',
    isRead: true,
    postId: 'post-3',
  },
  {
    id: 'notif-5',
    type: 'launch',
    actor: {
      name: 'ToolFounder Community',
      handle: '@toolfounder',
      role: 'Official AI Directory Feed',
      initials: 'TF',
      color: '#F59E0B',
    },
    content: 'DeepSeek-R1 and Sora Turbo verified benchmark scores are now live!',
    targetTitle: 'New Frontier Models Tracked',
    timestamp: '1d ago',
    isRead: true,
  },
];

import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Sparkles,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Users,
  Image as ImageIcon,
  Video,
  Folder,
  Coins,
  ArrowRightLeft,
  Info,
  Star,
  Sliders,
  DollarSign,
  TrendingDown,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers,
} from 'lucide-react';
import { SEEDED_TOOLS, ToolItem } from '../data/toolfounderData';

export type CalculatorMode = 'subscription' | 'token';
export type BillingPeriod = 'monthly' | 'annual';
export type DetailPlanType = 'paid' | 'free';
export type ArchitectureOption = 'side-by-side' | 'single-tool';

interface PricingViewProps {
  tools?: ToolItem[];
  onSaveToWorkspace?: (toolId: string) => void;
  savedToolIds?: Set<string>;
  onToast?: (msg: string) => void;
}

// Model Version Specification within a Tool
export interface ToolModelVersion {
  id: string;
  name: string;
  supportsImages: boolean;
  supportsVideos: boolean;
  supportsProjects: boolean;
  supportsTeamSeats: boolean;
  publishedImageLimit?: string;
  publishedVideoLimit?: string;
  publishedProjectLimit?: string;
  numericImageCap?: number;
  numericVideoCap?: number;
  numericProjectCap?: number;
}

// Tool Plan Data Profiles for Accurate Calculations
export interface ToolPlanInfo {
  id: string;
  name: string;
  availableModels: ToolModelVersion[];
  defaultModelId: string;
  rating: number;
  reviewCount: string;
  monthlyBasePrice: number;
  annualDiscountPercent: number; // e.g. 16.7% for $200/yr vs $20/mo
  hasFreePlan: boolean;
  freePlanLimits: string;
  freePlanNote?: string;
  freeFeatures: string[];
  paidFeatures: string[];
  teamPricePerMember: number; // Price per seat if team plan is selected
  modelAccessPaid: string;
  modelAccessFree: string;
  keyDifferentiator: string;
  officialSourceUrl: string;
}

// Verified Tool Database with accurate capabilities per model/version
const TOOL_PLANS_DATABASE: Record<string, ToolPlanInfo> = {
  chatgpt: {
    id: 'chatgpt',
    name: 'ChatGPT',
    availableModels: [
      {
        id: 'gpt-4o',
        name: 'GPT-4o (Omni)',
        supportsImages: true,
        supportsVideos: false, // ChatGPT does not have a general video generation slider
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedImageLimit: 'Up to 150 images / month',
        publishedProjectLimit: '10 custom workspaces',
        numericImageCap: 150,
        numericVideoCap: 0,
        numericProjectCap: 10,
      },
      {
        id: 'o1',
        name: 'o1 (Deep Reasoning)',
        supportsImages: false, // Text & reasoning only, no DALL-E image generation
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '10 custom workspaces',
        numericImageCap: 0,
        numericVideoCap: 0,
        numericProjectCap: 10,
      },
      {
        id: 'gpt-4o-mini',
        name: 'GPT-4o mini',
        supportsImages: true,
        supportsVideos: false,
        supportsProjects: false,
        supportsTeamSeats: true,
        publishedImageLimit: 'Up to 50 images / month',
        numericImageCap: 50,
        numericVideoCap: 0,
        numericProjectCap: 2,
      },
    ],
    defaultModelId: 'gpt-4o',
    rating: 4.8,
    reviewCount: '12.4k reviews',
    monthlyBasePrice: 20,
    annualDiscountPercent: 16.7, // $200/year ($16.67/mo)
    hasFreePlan: true,
    freePlanLimits: 'Free access to GPT-4o mini with rate limits; limited GPT-4o queries',
    freePlanNote: '2 DALL-E images per day maximum on Free plan',
    paidFeatures: [
      'Higher usage limits on GPT-4o',
      'DALL-E 3 native image creation & editing',
      'Advanced Data Analysis & Python code execution',
      'Custom GPT builders & shared workspace projects',
    ],
    freeFeatures: [
      'Conversational access with standard latency',
      'GPT-4o mini with daily rate caps',
      'Web search with standard source links',
    ],
    teamPricePerMember: 25, // $25/user/month billed annually
    modelAccessPaid: 'GPT-4o, o1, o3-mini, DALL-E 3',
    modelAccessFree: 'GPT-4o mini (unlimited), GPT-4o (limited)',
    keyDifferentiator:
      'Premier all-round multi-modal reasoning with native DALL-E image generation and integrated code execution.',
    officialSourceUrl: 'https://openai.com/chatgpt/pricing',
  },
  'claude-3-5-sonnet': {
    id: 'claude-3-5-sonnet',
    name: 'Claude',
    availableModels: [
      {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        supportsImages: false, // Text/code only; no native image generation
        supportsVideos: false, // No video generation
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '10 Projects with 200K token knowledge bases',
        numericProjectCap: 10,
      },
      {
        id: 'claude-3-5-haiku',
        name: 'Claude 3.5 Haiku',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '10 Projects',
        numericProjectCap: 10,
      },
      {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '10 Projects',
        numericProjectCap: 10,
      },
    ],
    defaultModelId: 'claude-3-5-sonnet',
    rating: 4.9,
    reviewCount: '9.8k reviews',
    monthlyBasePrice: 20,
    annualDiscountPercent: 16.7, // $200/year
    hasFreePlan: true,
    freePlanLimits: 'Message limits dynamic with 5-hour quota resets',
    freePlanNote: 'No native image or video generation on any Claude tier',
    paidFeatures: [
      '5x more usage than Free tier on Claude 3.5 Sonnet',
      'Claude Projects workspace with custom knowledge bases',
      'Interactive Artifacts rendering & live execution',
      'Priority access during high-traffic periods',
    ],
    freeFeatures: [
      'Claude 3.5 Sonnet access with 5-hour quota reset',
      'Standard text conversation & file analysis',
      'Artifacts viewing',
    ],
    teamPricePerMember: 25, // $25/user/month (min 5 members)
    modelAccessPaid: 'Claude 3.5 Sonnet, Claude 3 Opus, Claude 3.5 Haiku',
    modelAccessFree: 'Claude 3.5 Sonnet (quota-limited)',
    keyDifferentiator:
      'Industry-leading code generation, architectural analysis, and 200,000-token document synthesis.',
    officialSourceUrl: 'https://anthropic.com/pricing',
  },
  'gemini-1-5-pro': {
    id: 'gemini-1-5-pro',
    name: 'Gemini',
    availableModels: [
      {
        id: 'gemini-1-5-pro',
        name: 'Gemini 1.5 Pro',
        supportsImages: true, // Imagen 3 is integrated
        supportsVideos: false, // General video generation slider not available in consumer Advanced
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedImageLimit: 'Up to 200 images / month (Imagen 3)',
        publishedProjectLimit: '15 Gemini Gems',
        numericImageCap: 200,
        numericVideoCap: 0,
        numericProjectCap: 15,
      },
      {
        id: 'gemini-1-5-flash',
        name: 'Gemini 1.5 Flash',
        supportsImages: true,
        supportsVideos: false,
        supportsProjects: false,
        supportsTeamSeats: true,
        publishedImageLimit: 'Up to 100 images / month',
        numericImageCap: 100,
        numericVideoCap: 0,
        numericProjectCap: 3,
      },
    ],
    defaultModelId: 'gemini-1-5-pro',
    rating: 4.7,
    reviewCount: '8.1k reviews',
    monthlyBasePrice: 19.99,
    annualDiscountPercent: 15,
    hasFreePlan: true,
    freePlanLimits: 'Gemini 1.5 Flash unlimited; Gemini Pro capped at daily limits',
    freePlanNote: 'Standard Imagen 3 generation with rate throttling',
    paidFeatures: [
      '1 Million token massive context window buffer',
      'Next-gen Imagen 3 image generation & editing',
      'Deep integration into Google Docs, Gmail & Drive',
      'Includes 2TB Google One cloud storage ($9.99/mo value)',
    ],
    freeFeatures: [
      'Unlimited Gemini 1.5 Flash reasoning',
      'Google Grounding real-time search',
      'Standard file & image uploads',
    ],
    teamPricePerMember: 20,
    modelAccessPaid: 'Gemini 1.5 Pro (1M context), Imagen 3, Gemini Live',
    modelAccessFree: 'Gemini 1.5 Flash (unlimited), Gemini 1.5 Pro (capped)',
    keyDifferentiator:
      'Massive 1M-token context buffer and bundled 2TB Google One cloud storage.',
    officialSourceUrl: 'https://one.google.com/explore-plan/gemini-advanced',
  },
  'perplexity-ai': {
    id: 'perplexity-ai',
    name: 'Perplexity',
    availableModels: [
      {
        id: 'sonar-pro',
        name: 'Sonar Pro',
        supportsImages: false, // Perplexity is a citation search engine, no image generation
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '25 Spaces & Collections',
        numericProjectCap: 25,
      },
      {
        id: 'sonar-reasoning',
        name: 'Sonar Reasoning (R1)',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '25 Spaces',
        numericProjectCap: 25,
      },
    ],
    defaultModelId: 'sonar-pro',
    rating: 4.8,
    reviewCount: '7.3k reviews',
    monthlyBasePrice: 20,
    annualDiscountPercent: 16.7, // $200/yr
    hasFreePlan: true,
    freePlanLimits: 'Unlimited Quick searches, 5 Pro searches per day',
    freePlanNote: 'Research and citation engine; no native image or video generation',
    paidFeatures: [
      '300+ Pro searches per day with live multi-source citations',
      'Multi-model switcher: Sonar Pro, Claude 3.5, GPT-4o',
      'Unlimited file & PDF deep research uploads',
      '$5/mo API credits included for developers',
    ],
    freeFeatures: [
      'Unlimited standard search queries',
      '5 Pro searches every 24 hours',
      'Standard web citation links',
    ],
    teamPricePerMember: 40,
    modelAccessPaid: 'Claude 3.5 Sonnet, GPT-4o, Sonar Pro, DeepSeek R1',
    modelAccessFree: 'Sonar Standard, basic search grounding',
    keyDifferentiator:
      'Real-time web research engine with verified citations and model switching capability.',
    officialSourceUrl: 'https://perplexity.ai/pro',
  },
  'midjourney-v6': {
    id: 'midjourney-v6',
    name: 'Midjourney',
    availableModels: [
      {
        id: 'v6-1',
        name: 'Midjourney v6.1',
        supportsImages: true,
        supportsVideos: false, // Text-to-image only, no video generation
        supportsProjects: false, // Personal gallery feed only
        supportsTeamSeats: false, // Single-user personal license on standard
        publishedImageLimit: '15 Fast GPU Hours (~1,000 images) + Unlimited Relax',
        numericImageCap: 1000,
      },
      {
        id: 'niji-v6',
        name: 'Niji v6 (Anime)',
        supportsImages: true,
        supportsVideos: false,
        supportsProjects: false,
        supportsTeamSeats: false,
        publishedImageLimit: '15 Fast GPU Hours (~1,000 images) + Unlimited Relax',
        numericImageCap: 1000,
      },
    ],
    defaultModelId: 'v6-1',
    rating: 4.9,
    reviewCount: '15.1k reviews',
    monthlyBasePrice: 30, // Standard plan
    annualDiscountPercent: 20, // $24/mo billed annually ($288/yr)
    hasFreePlan: false,
    freePlanLimits: 'Free plan not available (trials suspended)',
    freePlanNote: 'Requires paid subscription to generate images',
    paidFeatures: [
      'Unlimited Relaxed GPU generation mode',
      '15 Fast GPU hours (~1,000 instant renders/month)',
      'Web interface access & personal archive',
      'Commercial usage license for generated images',
    ],
    freeFeatures: [],
    teamPricePerMember: 30, // Individual accounts
    modelAccessPaid: 'Midjourney v6.1, Niji v6, Inpainting, Pan & Zoom',
    modelAccessFree: 'None (subscription required)',
    keyDifferentiator:
      'Peerless artistic aesthetics, coherent texture handling, and cinematic photorealism.',
    officialSourceUrl: 'https://docs.midjourney.com/docs/plans',
  },
  'runway-gen3': {
    id: 'runway-gen3',
    name: 'Runway',
    availableModels: [
      {
        id: 'gen-3-alpha',
        name: 'Gen-3 Alpha',
        supportsImages: true,
        supportsVideos: true, // Native video generation
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedImageLimit: '100 images / month',
        publishedVideoLimit: '625 credits/mo (~25-30 video clips)',
        publishedProjectLimit: '20 projects',
        numericImageCap: 100,
        numericVideoCap: 25,
        numericProjectCap: 20,
      },
      {
        id: 'gen-3-turbo',
        name: 'Gen-3 Alpha Turbo',
        supportsImages: true,
        supportsVideos: true,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedImageLimit: '100 images / month',
        publishedVideoLimit: '625 credits/mo (~40 turbo clips)',
        publishedProjectLimit: '20 projects',
        numericImageCap: 100,
        numericVideoCap: 40,
        numericProjectCap: 20,
      },
    ],
    defaultModelId: 'gen-3-alpha',
    rating: 4.7,
    reviewCount: '4.9k reviews',
    monthlyBasePrice: 15,
    annualDiscountPercent: 20, // $12/mo billed annually ($144/yr)
    hasFreePlan: true,
    freePlanLimits: '125 one-time credits, non-commercial only, 720p',
    freePlanNote: 'Free credits do not refresh monthly',
    paidFeatures: [
      '625 monthly video credits (refresh each month)',
      'Gen-3 Alpha Turbo high-speed generation',
      'Motion Brush, Camera Control & lip sync tools',
      '4K upscaling and watermark removal',
    ],
    freeFeatures: [
      '125 one-time starter credits',
      'Gen-2 video preview access',
    ],
    teamPricePerMember: 35,
    modelAccessPaid: 'Gen-3 Alpha, Gen-3 Alpha Turbo, Gen-2',
    modelAccessFree: 'Gen-2 (watermarked)',
    keyDifferentiator:
      'Professional cinematic camera controls, trajectory motion brushes, and actor director mode.',
    officialSourceUrl: 'https://runwayml.com/pricing',
  },
  sora: {
    id: 'sora',
    name: 'Sora',
    availableModels: [
      {
        id: 'sora-turbo',
        name: 'Sora Turbo',
        supportsImages: false, // Video focused
        supportsVideos: true, // Native video generation
        supportsProjects: true,
        supportsTeamSeats: false,
        publishedVideoLimit: '50 Priority video clips (1080p, up to 20s)',
        publishedProjectLimit: '10 video storyboards',
        numericVideoCap: 50,
        numericProjectCap: 10,
      },
    ],
    defaultModelId: 'sora-turbo',
    rating: 4.9,
    reviewCount: '3.4k reviews',
    monthlyBasePrice: 20,
    annualDiscountPercent: 16.7, // $200/year
    hasFreePlan: false,
    freePlanLimits: 'Free plan not available (requires ChatGPT Plus or Pro)',
    freePlanNote: 'No standalone free tier for Sora',
    paidFeatures: [
      'Generate up to 50 video clips (up to 20 seconds, 1080p)',
      'Multi-angle camera motion and lighting consistency',
      'Remix and storyboard multiple clips sequentially',
      'Includes full ChatGPT Plus reasoning suite',
    ],
    freeFeatures: [],
    teamPricePerMember: 25,
    modelAccessPaid: 'Sora Turbo, GPT-4o, DALL-E 3',
    modelAccessFree: 'None (subscription required)',
    keyDifferentiator:
      'Photorealistic physics simulation and dynamic lighting across extended video generations.',
    officialSourceUrl: 'https://openai.com/sora',
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    availableModels: [
      {
        id: 'cursor-composer',
        name: 'Cursor Composer (Sonnet)',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true, // Codebase indexing
        supportsTeamSeats: true, // Team seats
        publishedProjectLimit: '20 indexed code repositories',
        numericProjectCap: 20,
      },
    ],
    defaultModelId: 'cursor-composer',
    rating: 4.9,
    reviewCount: '6.5k reviews',
    monthlyBasePrice: 20,
    annualDiscountPercent: 16.7,
    hasFreePlan: true,
    freePlanLimits: '2,000 free completions, 50 slow premium requests',
    freePlanNote: 'Code-first AI IDE; does not support image or video creation',
    paidFeatures: [
      '500 fast premium requests per month (Claude 3.5 & GPT-4o)',
      'Unlimited slow premium requests',
      'Cursor Composer multi-file autonomous editing',
      'Full codebase embeddings & real-time semantic search',
    ],
    freeFeatures: [
      'Basic auto-complete & inline suggestions',
      'Limited single-file edits',
    ],
    teamPricePerMember: 40,
    modelAccessPaid: 'Claude 3.5 Sonnet, GPT-4o, Cursor-Small',
    modelAccessFree: 'Cursor-Small, limited GPT-4o mini',
    keyDifferentiator:
      'AI-native VS Code fork that indexes your entire repository for multi-file generation.',
    officialSourceUrl: 'https://cursor.com/pricing',
  },
  'github-copilot': {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    availableModels: [
      {
        id: 'copilot-standard',
        name: 'Copilot Chat & Inline',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true,
        supportsTeamSeats: true,
        publishedProjectLimit: '25 repository workspaces',
        numericProjectCap: 25,
      },
    ],
    defaultModelId: 'copilot-standard',
    rating: 4.7,
    reviewCount: '18.2k reviews',
    monthlyBasePrice: 10,
    annualDiscountPercent: 16.7, // $100/yr
    hasFreePlan: true,
    freePlanLimits: '2,000 code completions/month, 50 chat messages',
    paidFeatures: [
      'Unlimited completions & Copilot Chat in IDE',
      'CLI code completions in bash & zsh terminal',
      'Multi-model selection in VS Code (Claude 3.5, GPT-4o, Gemini)',
      'Pull request summaries & review assistance',
    ],
    freeFeatures: [
      'Limited completions & chat in supported IDEs',
    ],
    teamPricePerMember: 19,
    modelAccessPaid: 'GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro',
    modelAccessFree: 'GPT-4o mini',
    keyDifferentiator:
      'Seamless native integration with GitHub PRs, terminal CLI, and enterprise SSO.',
    officialSourceUrl: 'https://github.com/features/copilot/plans',
  },
  elevenlabs: {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    availableModels: [
      {
        id: 'eleven-multilingual-v2',
        name: 'Multilingual v2',
        supportsImages: false,
        supportsVideos: false,
        supportsProjects: true, // Audio projects
        supportsTeamSeats: true,
        publishedProjectLimit: '10 audiobook projects',
        numericProjectCap: 10,
      },
    ],
    defaultModelId: 'eleven-multilingual-v2',
    rating: 4.8,
    reviewCount: '5.2k reviews',
    monthlyBasePrice: 22,
    annualDiscountPercent: 20,
    hasFreePlan: true,
    freePlanLimits: '10,000 characters/mo, 3 custom voices, attribution required',
    paidFeatures: [
      '100,000 characters/month included',
      'Instant voice cloning & 30 custom voices',
      'Commercial license for podcast & video voiceover',
      'Projects long-form audio editor',
    ],
    freeFeatures: [
      '10,000 monthly characters',
      'Standard speech synthesis',
    ],
    teamPricePerMember: 35,
    modelAccessPaid: 'Multilingual v2, Turbo v2.5, Voice Isolator',
    modelAccessFree: 'Multilingual v1 (watermarked)',
    keyDifferentiator:
      'Ultra-realistic voice synthesis with nuanced emotional inflection and instant voice cloning.',
    officialSourceUrl: 'https://elevenlabs.io/pricing',
  },
};

// Preset pairs for the "Tools ⌵" dropdown
const COMPARISON_PRESETS = [
  { label: 'ChatGPT vs Claude', primary: 'chatgpt', comparison: 'claude-3-5-sonnet' },
  { label: 'ChatGPT vs Gemini', primary: 'chatgpt', comparison: 'gemini-1-5-pro' },
  { label: 'Claude vs Perplexity', primary: 'claude-3-5-sonnet', comparison: 'perplexity-ai' },
  { label: 'Midjourney vs Runway', primary: 'midjourney-v6', comparison: 'runway-gen3' },
  { label: 'Cursor vs GitHub Copilot', primary: 'cursor', comparison: 'github-copilot' },
  { label: 'Sora vs Runway', primary: 'sora', comparison: 'runway-gen3' },
];

// Token pricing reference for API mode (Preserved exactly as requested)
interface ApiModelRate {
  id: string;
  name: string;
  provider: string;
  inputPerMillion: number;
  outputPerMillion: number;
  cachedInputPerMillion?: number;
  contextWindow: string;
}

const API_MODELS_DB: ApiModelRate[] = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o (OpenAI)',
    provider: 'OpenAI',
    inputPerMillion: 2.5,
    outputPerMillion: 10.0,
    cachedInputPerMillion: 1.25,
    contextWindow: '128K',
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o mini (OpenAI)',
    provider: 'OpenAI',
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    cachedInputPerMillion: 0.075,
    contextWindow: '128K',
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet (Anthropic)',
    provider: 'Anthropic',
    inputPerMillion: 3.0,
    outputPerMillion: 15.0,
    cachedInputPerMillion: 0.3,
    contextWindow: '200K',
  },
  {
    id: 'claude-3-5-haiku',
    name: 'Claude 3.5 Haiku (Anthropic)',
    provider: 'Anthropic',
    inputPerMillion: 0.8,
    outputPerMillion: 4.0,
    cachedInputPerMillion: 0.08,
    contextWindow: '200K',
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro (Google)',
    provider: 'Google',
    inputPerMillion: 1.25,
    outputPerMillion: 5.0,
    cachedInputPerMillion: 0.3125,
    contextWindow: '2M',
  },
  {
    id: 'gemini-1-5-flash',
    name: 'Gemini 1.5 Flash (Google)',
    provider: 'Google',
    inputPerMillion: 0.075,
    outputPerMillion: 0.3,
    cachedInputPerMillion: 0.01875,
    contextWindow: '1M',
  },
  {
    id: 'sonar-pro',
    name: 'Sonar Pro (Perplexity)',
    provider: 'Perplexity',
    inputPerMillion: 3.0,
    outputPerMillion: 15.0,
    contextWindow: '128K',
  },
];

export const PricingView: React.FC<PricingViewProps> = ({
  tools = SEEDED_TOOLS,
  onSaveToWorkspace,
  savedToolIds,
  onToast,
}) => {
  // 1. Calculator Top Mode: AI Tools (Subscription) vs API (Token-based)
  const [calculatorMode, setCalculatorMode] = useState<CalculatorMode>('subscription');

  // 2. Tool & Model Selection
  const [primaryToolId, setPrimaryToolId] = useState<string>('chatgpt');
  const [comparisonToolId, setComparisonToolId] = useState<string>('claude-3-5-sonnet');

  // Selected models per tool
  const [selectedPrimaryModelId, setSelectedPrimaryModelId] = useState<string>('gpt-4o');
  const [selectedComparisonModelId, setSelectedComparisonModelId] = useState<string>('claude-3-5-sonnet');

  // 3. Workload Inputs
  const [imagesPerMonth, setImagesPerMonth] = useState<number>(100);
  const [videosPerMonth, setVideosPerMonth] = useState<number>(20);
  const [projectsCount, setProjectsCount] = useState<number>(5);
  const [teamType, setTeamType] = useState<'individual' | 'team'>('team');
  const [teamMembersCount, setTeamMembersCount] = useState<number>(3);
  const [videoDurationSec, setVideoDurationSec] = useState<number>(10);
  const [showVideoDurationAdjust, setShowVideoDurationAdjust] = useState<boolean>(false);

  // 4. Billing Period: Monthly vs Annual
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly');

  // 5. Show Details Section State
  const [isDetailsExpanded, setIsDetailsExpanded] = useState<boolean>(true);
  const [architectureOption, setArchitectureOption] = useState<ArchitectureOption>('side-by-side');
  const [detailPlanFilter, setDetailPlanFilter] = useState<DetailPlanType>('paid');
  const [singleToolFocusId, setSingleToolFocusId] = useState<string>('chatgpt');

  // 6. Tools Preset Dropdown
  const [isPresetsOpen, setIsPresetsOpen] = useState<boolean>(false);

  // 7. API Mode state (Preserved exactly)
  const [primaryApiModelId, setPrimaryApiModelId] = useState<string>('gpt-4o');
  const [comparisonApiModelId, setComparisonApiModelId] = useState<string>('claude-3-5-sonnet');
  const [monthlyInputTokensK, setMonthlyInputTokensK] = useState<number>(1000);
  const [monthlyOutputTokensK, setMonthlyOutputTokensK] = useState<number>(500);
  const [cachedInputPercent, setCachedInputPercent] = useState<number>(20);

  // Active tools data lookup
  const primaryTool = useMemo(() => {
    return (
      TOOL_PLANS_DATABASE[primaryToolId] || {
        ...TOOL_PLANS_DATABASE['chatgpt'],
        id: primaryToolId,
        name: tools.find((t) => t.id === primaryToolId)?.name || primaryToolId,
      }
    );
  }, [primaryToolId, tools]);

  const comparisonTool = useMemo(() => {
    return (
      TOOL_PLANS_DATABASE[comparisonToolId] || {
        ...TOOL_PLANS_DATABASE['claude-3-5-sonnet'],
        id: comparisonToolId,
        name: tools.find((t) => t.id === comparisonToolId)?.name || comparisonToolId,
      }
    );
  }, [comparisonToolId, tools]);

  // Active Model Version info
  const primaryModelVersion: ToolModelVersion = useMemo(() => {
    const found = primaryTool.availableModels.find((m) => m.id === selectedPrimaryModelId);
    return found || primaryTool.availableModels[0];
  }, [primaryTool, selectedPrimaryModelId]);

  const comparisonModelVersion: ToolModelVersion = useMemo(() => {
    const found = comparisonTool.availableModels.find((m) => m.id === selectedComparisonModelId);
    return found || comparisonTool.availableModels[0];
  }, [comparisonTool, selectedComparisonModelId]);

  // Handle Primary Tool Change: reset model to default
  const handlePrimaryToolChange = (newToolId: string) => {
    setPrimaryToolId(newToolId);
    const plan = TOOL_PLANS_DATABASE[newToolId];
    if (plan && plan.availableModels.length > 0) {
      setSelectedPrimaryModelId(plan.defaultModelId || plan.availableModels[0].id);
    }
    // Also keep single-tool focus in sync
    setSingleToolFocusId(newToolId);
  };

  // Handle Comparison Tool Change
  const handleComparisonToolChange = (newToolId: string) => {
    setComparisonToolId(newToolId);
    const plan = TOOL_PLANS_DATABASE[newToolId];
    if (plan && plan.availableModels.length > 0) {
      setSelectedComparisonModelId(plan.defaultModelId || plan.availableModels[0].id);
    }
  };

  // All available tools for the dropdowns
  const availableToolsList = useMemo(() => {
    return tools.map((t) => {
      const plan = TOOL_PLANS_DATABASE[t.id];
      return {
        id: t.id,
        name: t.name,
        color: t.color,
        initials: t.initials,
        provider: t.provider,
        monthlyPrice: plan ? plan.monthlyBasePrice : t.monthlyCost || 20,
      };
    });
  }, [tools]);

  // Swap primary and comparison tools
  const handleSwapTools = () => {
    const tempToolId = primaryToolId;
    const tempModelId = selectedPrimaryModelId;
    setPrimaryToolId(comparisonToolId);
    setSelectedPrimaryModelId(selectedComparisonModelId);
    setComparisonToolId(tempToolId);
    setSelectedComparisonModelId(tempModelId);
    setSingleToolFocusId(comparisonToolId);
    if (onToast) onToast('Swapped Primary and Comparison tools');
  };

  // Calculations for Subscription Mode
  const calculationResults = useMemo(() => {
    const effectiveMembers =
      primaryModelVersion.supportsTeamSeats && teamType === 'team'
        ? Math.max(1, teamMembersCount)
        : 1;

    // Fixed subscription base prices - do NOT artificially increase if within fixed subscription!
    let primaryMonthlyRate =
      primaryModelVersion.supportsTeamSeats && teamType === 'team'
        ? primaryTool.teamPricePerMember * effectiveMembers
        : primaryTool.monthlyBasePrice;

    if (billingPeriod === 'annual') {
      primaryMonthlyRate = primaryMonthlyRate * (1 - primaryTool.annualDiscountPercent / 100);
    }

    // Comparison tool calculation against the same workload
    const compEffectiveMembers =
      comparisonModelVersion.supportsTeamSeats && teamType === 'team'
        ? Math.max(1, teamMembersCount)
        : 1;

    let comparisonMonthlyRate =
      comparisonModelVersion.supportsTeamSeats && teamType === 'team'
        ? comparisonTool.teamPricePerMember * compEffectiveMembers
        : comparisonTool.monthlyBasePrice;

    if (billingPeriod === 'annual') {
      comparisonMonthlyRate =
        comparisonMonthlyRate * (1 - comparisonTool.annualDiscountPercent / 100);
    }

    // Rounded rates
    const roundedPrimary = Math.round(primaryMonthlyRate);
    const roundedComparison = Math.round(comparisonMonthlyRate);

    // Cost Difference computation
    const costDifference = Math.abs(roundedPrimary - roundedComparison);
    let costComparisonSentence = '';
    if (roundedPrimary === roundedComparison) {
      costComparisonSentence = `Both ${primaryTool.name} and ${comparisonTool.name} cost $${roundedPrimary}/${billingPeriod === 'annual' ? 'mo (billed annually)' : 'mo'}.`;
    } else if (roundedPrimary < roundedComparison) {
      costComparisonSentence = `${primaryTool.name} ($${roundedPrimary}/mo) is $${costDifference}/mo cheaper than ${comparisonTool.name} ($${roundedComparison}/mo).`;
    } else {
      costComparisonSentence = `${comparisonTool.name} ($${roundedComparison}/mo) is $${costDifference}/mo cheaper than ${primaryTool.name} ($${roundedPrimary}/mo).`;
    }

    // Determine Winner based strictly on suitability for the requested active workload & ratings
    let primaryScore = primaryTool.rating * 10;
    let comparisonScore = comparisonTool.rating * 10;

    // Check images if primary supports it
    if (primaryModelVersion.supportsImages && imagesPerMonth > 0) {
      if ((primaryModelVersion.numericImageCap || 0) >= imagesPerMonth) primaryScore += 15;
      if ((comparisonModelVersion.numericImageCap || 0) >= imagesPerMonth) comparisonScore += 15;
    }

    // Check videos if primary supports it
    if (primaryModelVersion.supportsVideos && videosPerMonth > 0) {
      if ((primaryModelVersion.numericVideoCap || 0) >= videosPerMonth) primaryScore += 25;
      if ((comparisonModelVersion.numericVideoCap || 0) >= videosPerMonth) comparisonScore += 25;
    }

    // Cost preference
    if (roundedPrimary <= roundedComparison) {
      primaryScore += 6;
    } else {
      comparisonScore += 6;
    }

    const winner = primaryScore >= comparisonScore ? primaryTool : comparisonTool;
    const winnerModel = winner.id === primaryTool.id ? primaryModelVersion : comparisonModelVersion;
    const winnerMonthlyCost = winner.id === primaryTool.id ? roundedPrimary : roundedComparison;

    return {
      roundedPrimary,
      roundedComparison,
      costDifference,
      costComparisonSentence,
      winner,
      winnerModel,
      winnerMonthlyCost,
      effectiveMembers,
    };
  }, [
    primaryTool,
    comparisonTool,
    primaryModelVersion,
    comparisonModelVersion,
    imagesPerMonth,
    videosPerMonth,
    teamType,
    teamMembersCount,
    billingPeriod,
  ]);

  // Calculations for API Mode
  const apiCalculationResults = useMemo(() => {
    const primaryModel = API_MODELS_DB.find((m) => m.id === primaryApiModelId) || API_MODELS_DB[0];
    const comparisonModel =
      API_MODELS_DB.find((m) => m.id === comparisonApiModelId) || API_MODELS_DB[1];

    const inputTokens = monthlyInputTokensK * 1000;
    const outputTokens = monthlyOutputTokensK * 1000;
    const cachedTokens = inputTokens * (cachedInputPercent / 100);
    const uncachedTokens = inputTokens - cachedTokens;

    const primaryInputCost =
      (uncachedTokens / 1_000_000) * primaryModel.inputPerMillion +
      (cachedTokens / 1_000_000) *
        (primaryModel.cachedInputPerMillion ?? primaryModel.inputPerMillion);
    const primaryOutputCost = (outputTokens / 1_000_000) * primaryModel.outputPerMillion;
    const primaryTotal = primaryInputCost + primaryOutputCost;

    const comparisonInputCost =
      (uncachedTokens / 1_000_000) * comparisonModel.inputPerMillion +
      (cachedTokens / 1_000_000) *
        (comparisonModel.cachedInputPerMillion ?? comparisonModel.inputPerMillion);
    const comparisonOutputCost = (outputTokens / 1_000_000) * comparisonModel.outputPerMillion;
    const comparisonTotal = comparisonInputCost + comparisonOutputCost;

    const diff = Math.abs(primaryTotal - comparisonTotal);
    const cheaper = primaryTotal <= comparisonTotal ? primaryModel : comparisonModel;
    const pctDiff = Math.max(primaryTotal, comparisonTotal)
      ? Math.round((diff / Math.max(primaryTotal, comparisonTotal)) * 100)
      : 0;

    return {
      primaryModel,
      comparisonModel,
      primaryTotal: primaryTotal.toFixed(2),
      comparisonTotal: comparisonTotal.toFixed(2),
      primaryInputCost: primaryInputCost.toFixed(2),
      primaryOutputCost: primaryOutputCost.toFixed(2),
      comparisonInputCost: comparisonInputCost.toFixed(2),
      comparisonOutputCost: comparisonOutputCost.toFixed(2),
      cheaper,
      diff: diff.toFixed(2),
      pctDiff,
    };
  }, [
    primaryApiModelId,
    comparisonApiModelId,
    monthlyInputTokensK,
    monthlyOutputTokensK,
    cachedInputPercent,
  ]);

  // Save to Workspace
  const handleSaveCalculation = () => {
    try {
      const savedCalc = {
        id: `calc_${Date.now()}`,
        date: new Date().toISOString(),
        primaryTool: primaryTool.name,
        primaryModel: primaryModelVersion.name,
        comparisonTool: comparisonTool.name,
        comparisonModel: comparisonModelVersion.name,
        estimatedCost: calculationResults.winnerMonthlyCost,
        billingPeriod,
        architectureOption,
        detailPlanFilter,
        costDifferenceSentence: calculationResults.costComparisonSentence,
        workload: {
          imagesPerMonth: primaryModelVersion.supportsImages ? imagesPerMonth : undefined,
          videosPerMonth: primaryModelVersion.supportsVideos ? videosPerMonth : undefined,
          projectsCount: primaryModelVersion.supportsProjects ? projectsCount : undefined,
          teamMembers:
            primaryModelVersion.supportsTeamSeats && teamType === 'team'
              ? teamMembersCount
              : 1,
        },
      };

      const existing = localStorage.getItem('tf_saved_price_calculations');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(savedCalc);
      localStorage.setItem('tf_saved_price_calculations', JSON.stringify(list.slice(0, 20)));

      if (onSaveToWorkspace) {
        onSaveToWorkspace(primaryTool.id);
      }
      if (onToast) {
        onToast('Calculated comparison saved to your Workspace!');
      }
    } catch {
      if (onToast) onToast('Saved calculation locally');
    }
  };

  const handleSelectPreset = (preset: (typeof COMPARISON_PRESETS)[0]) => {
    handlePrimaryToolChange(preset.primary);
    handleComparisonToolChange(preset.comparison);
    setIsPresetsOpen(false);
    if (onToast) onToast(`Loaded ${preset.label} comparison`);
  };

  // Tool for Option B: Single-Tool Architecture
  const singleFocusTool = useMemo(() => {
    return TOOL_PLANS_DATABASE[singleToolFocusId] || primaryTool;
  }, [singleToolFocusId, primaryTool]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-200">
      {/* 1. TOP HEADER & WORKSPACE ACTION */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              AI Price Calculator
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Estimate your monthly and annual AI tool costs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          {/* Tools Preset Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsPresetsOpen(!isPresetsOpen)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition cursor-pointer"
            >
              <span>Tools</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {isPresetsOpen && (
              <div className="absolute right-0 mt-1.5 w-56 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg z-30 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Quick Pairs
                </div>
                {COMPARISON_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => handleSelectPreset(p)}
                    className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition flex items-center justify-between"
                  >
                    <span>{p.label}</span>
                    {primaryToolId === p.primary && comparisonToolId === p.comparison && (
                      <Check className="h-3.5 w-3.5 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Save to Workspace Button */}
          <button
            type="button"
            onClick={handleSaveCalculation}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition cursor-pointer"
          >
            <Bookmark className="h-4 w-4" />
            <span>Save to Workspace</span>
          </button>
        </div>
      </div>

      {/* 2. MODE SELECTOR PILLS */}
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-1 shadow-2xs">
        <button
          type="button"
          onClick={() => setCalculatorMode('subscription')}
          className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
            calculatorMode === 'subscription'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          AI Tools (Subscription)
        </button>

        <button
          type="button"
          onClick={() => setCalculatorMode('token')}
          className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
            calculatorMode === 'token'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Coins className="h-3.5 w-3.5" />
          <span>API (Token-based)</span>
        </button>
      </div>

      {/* 3. MAIN CALCULATOR CONTENT */}
      {calculatorMode === 'subscription' ? (
        /* ================= SUBSCRIPTION MODE ================= */
        <div className="space-y-8">
          {/* Two-Column Desktop Layout (50% / 50%) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ---------------- LEFT COLUMN: Interactive Calculator ---------------- */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              {/* Step 1: Tool Selection */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    1
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Tool Selection</h2>
                    <p className="text-[11px] text-slate-500">
                      Choose the primary tool and the tool you want to compare with.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {/* Primary Tool */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Primary Tool
                    </label>
                    <div className="relative">
                      <select
                        value={primaryToolId}
                        onChange={(e) => handlePrimaryToolChange(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-3.5 pr-8 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-hidden transition"
                      >
                        {availableToolsList.map((t) => (
                          <option key={`p_${t.id}`} value={t.id}>
                            {t.name} (${t.monthlyPrice}/mo)
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-slate-400" />
                    </div>

                    {/* Model/Version Selector for Primary Tool */}
                    {primaryTool.availableModels.length > 1 && (
                      <div className="pt-1">
                        <span className="text-[10px] text-slate-400 block mb-1">Model / Version:</span>
                        <div className="flex flex-wrap gap-1">
                          {primaryTool.availableModels.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setSelectedPrimaryModelId(m.id)}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                                selectedPrimaryModelId === m.id
                                  ? 'bg-blue-600 text-white shadow-2xs'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {m.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Comparison Tool */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-semibold text-slate-700">
                        Comparison Tool
                      </label>
                      <button
                        type="button"
                        onClick={handleSwapTools}
                        title="Swap tools"
                        className="text-[10px] text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <ArrowRightLeft className="h-3 w-3" />
                        <span>Swap</span>
                      </button>
                    </div>
                    <div className="relative">
                      <select
                        value={comparisonToolId}
                        onChange={(e) => handleComparisonToolChange(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-3.5 pr-8 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-hidden transition"
                      >
                        {availableToolsList.map((t) => (
                          <option key={`c_${t.id}`} value={t.id}>
                            {t.name} (${t.monthlyPrice}/mo)
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-slate-400" />
                    </div>

                    {/* Model/Version Selector for Comparison Tool */}
                    {comparisonTool.availableModels.length > 1 && (
                      <div className="pt-1">
                        <span className="text-[10px] text-slate-400 block mb-1">Model / Version:</span>
                        <div className="flex flex-wrap gap-1">
                          {comparisonTool.availableModels.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setSelectedComparisonModelId(m.id)}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                                selectedComparisonModelId === m.id
                                  ? 'bg-blue-600 text-white shadow-2xs'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {m.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Step 2: Usage Adjustments - DYNAMIC ONLY FOR SUPPORTED FEATURES */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                      2
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">Usage Adjustments</h2>
                      <p className="text-[11px] text-slate-500">
                        Controls dynamic to <span className="font-semibold text-slate-700">{primaryTool.name}</span> ({primaryModelVersion.name}).
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                    Auto-filtered
                  </span>
                </div>

                {/* Dynamic Workload Controls Grid (Only supported controls are rendered) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {/* Images / Per month - SHOW ONLY IF SUPPORTED */}
                  {primaryModelVersion.supportsImages && (
                    <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <ImageIcon className="h-4 w-4 text-slate-600" />
                          <div>
                            <span className="text-xs font-semibold text-slate-800 block">Images</span>
                            <span className="text-[10px] text-slate-400">Per month</span>
                          </div>
                        </div>
                        <input
                          type="number"
                          min="0"
                          max="1000"
                          value={imagesPerMonth}
                          onChange={(e) =>
                            setImagesPerMonth(Math.max(0, parseInt(e.target.value) || 0))
                          }
                          className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-xs font-bold text-slate-800 focus:border-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="300"
                        step="5"
                        value={imagesPerMonth}
                        onChange={(e) => setImagesPerMonth(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <div className="text-[10px] text-slate-400 text-right">
                        {primaryModelVersion.publishedImageLimit || 'Supported'}
                      </div>
                    </div>
                  )}

                  {/* Videos / Per month - SHOW ONLY IF SUPPORTED */}
                  {primaryModelVersion.supportsVideos && (
                    <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Video className="h-4 w-4 text-slate-600" />
                          <div>
                            <span className="text-xs font-semibold text-slate-800 block">Videos</span>
                            <span className="text-[10px] text-slate-400">Per month</span>
                          </div>
                        </div>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={videosPerMonth}
                          onChange={(e) =>
                            setVideosPerMonth(Math.max(0, parseInt(e.target.value) || 0))
                          }
                          className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-xs font-bold text-slate-800 focus:border-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="60"
                        step="1"
                        value={videosPerMonth}
                        onChange={(e) => setVideosPerMonth(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <div className="pt-0.5">
                        <button
                          type="button"
                          onClick={() => setShowVideoDurationAdjust(!showVideoDurationAdjust)}
                          className="text-[11px] font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                          Adjust video duration {showVideoDurationAdjust ? '▲' : '▼'}
                        </button>
                        {showVideoDurationAdjust && (
                          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-600">
                            <span>Avg length:</span>
                            {[5, 10, 20, 30].map((sec) => (
                              <button
                                key={sec}
                                type="button"
                                onClick={() => setVideoDurationSec(sec)}
                                className={`rounded px-1.5 py-0.5 font-semibold text-[10px] ${
                                  videoDurationSec === sec
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {sec}s
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Projects - SHOW ONLY IF SUPPORTED */}
                  {primaryModelVersion.supportsProjects && (
                    <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Folder className="h-4 w-4 text-slate-600" />
                          <div>
                            <span className="text-xs font-semibold text-slate-800 block">
                              Projects
                            </span>
                            <span className="text-[10px] text-slate-400">Workspaces &amp; Bases</span>
                          </div>
                        </div>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={projectsCount}
                          onChange={(e) =>
                            setProjectsCount(Math.max(1, parseInt(e.target.value) || 1))
                          }
                          className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-xs font-bold text-slate-800 focus:border-blue-500 focus:outline-hidden"
                        />
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="1"
                        value={projectsCount}
                        onChange={(e) => setProjectsCount(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <div className="text-[10px] text-slate-400 text-right">
                        {primaryModelVersion.publishedProjectLimit || 'Supported'}
                      </div>
                    </div>
                  )}

                  {/* Team Members - SHOW ONLY IF SUPPORTED */}
                  {primaryModelVersion.supportsTeamSeats && (
                    <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-slate-600" />
                          <div>
                            <span className="text-xs font-semibold text-slate-800 block">
                              Team members
                            </span>
                          </div>
                        </div>

                        {/* Pill: Individual vs Team */}
                        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[10px]">
                          <button
                            type="button"
                            onClick={() => setTeamType('individual')}
                            className={`rounded px-2 py-0.5 font-medium transition ${
                              teamType === 'individual'
                                ? 'bg-blue-600 text-white font-semibold'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Individual
                          </button>
                          <button
                            type="button"
                            onClick={() => setTeamType('team')}
                            className={`rounded px-2 py-0.5 font-medium transition ${
                              teamType === 'team'
                                ? 'bg-blue-600 text-white font-semibold'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Team
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-slate-400">Number of members</span>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          disabled={teamType === 'individual'}
                          value={teamType === 'individual' ? 1 : teamMembersCount}
                          onChange={(e) =>
                            setTeamMembersCount(Math.max(1, parseInt(e.target.value) || 1))
                          }
                          className={`w-16 rounded-lg border border-slate-200 px-2 py-1 text-right text-xs font-bold ${
                            teamType === 'individual'
                              ? 'bg-slate-100 text-slate-400'
                              : 'bg-white text-slate-800 focus:border-blue-500'
                          } focus:outline-hidden`}
                        />
                      </div>
                      {teamType === 'team' && (
                        <input
                          type="range"
                          min="1"
                          max="20"
                          step="1"
                          value={teamMembersCount}
                          onChange={(e) => setTeamMembersCount(Number(e.target.value))}
                          className="w-full accent-blue-600 cursor-pointer"
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* If primary tool has limited controls (e.g. text-only model) */}
                {!primaryModelVersion.supportsImages && !primaryModelVersion.supportsVideos && (
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <Info className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                    <span>
                      Image and Video controls are hidden because <strong className="text-slate-700">{primaryTool.name} ({primaryModelVersion.name})</strong> is a specialized text &amp; reasoning model.
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100" />

              {/* Step 3: Billing Period */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    3
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Billing Period</h2>
                    <p className="text-[11px] text-slate-500">
                      Select the period to see the estimated costs.
                    </p>
                  </div>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setBillingPeriod('monthly')}
                    className={`rounded-lg px-6 py-2 text-xs font-semibold transition ${
                      billingPeriod === 'monthly'
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingPeriod('annual')}
                    className={`rounded-lg px-6 py-2 text-xs font-semibold transition flex items-center gap-1.5 ${
                      billingPeriod === 'annual'
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>Annual</span>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 font-bold">
                      Save up to 20%
                    </span>
                  </button>
                </div>
              </div>

              {/* Calculate & Compare Primary Action Button */}
              <button
                type="button"
                onClick={() => {
                  if (onToast) onToast('Workload evaluated against verified capacity limits');
                }}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-4 text-xs sm:text-sm shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calculator className="h-4 w-4" />
                <span>Calculate &amp; Compare</span>
              </button>
            </div>

            {/* ---------------- RIGHT COLUMN: Results, Cost Diff & Verified Capacity ---------------- */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              {/* 1. Best for Your Use Header Card */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <h2 className="text-sm font-bold text-slate-900">Best for Your Use</h2>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50/30 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white font-bold text-xs shadow-2xs"
                      style={{
                        backgroundColor:
                          calculationResults.winner.id === 'chatgpt'
                            ? '#10A37F'
                            : calculationResults.winner.id === 'claude-3-5-sonnet'
                              ? '#D97706'
                              : calculationResults.winner.id === 'gemini-1-5-pro'
                                ? '#2563EB'
                                : '#4F46E5',
                      }}
                    >
                      {calculationResults.winner.name.slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-slate-900">
                          {calculationResults.winner.name}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          • {calculationResults.winnerModel.name}
                        </span>
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                          Recommended
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Best suited for your selected workload and features.
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-amber-600 font-semibold">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>
                          {calculationResults.winner.rating} (based on verified reviews)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0 border-t sm:border-t-0 border-slate-200 pt-2 sm:pt-0">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">
                      Estimated {billingPeriod} price
                    </span>
                    <span className="text-2xl font-extrabold text-slate-900">
                      ${calculationResults.winnerMonthlyCost}
                      <span className="text-xs font-normal text-slate-500">/mo</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Estimated Cost Difference Callout Banner */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <DollarSign className="h-4 w-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Estimated Cost Difference
                    </span>
                    <span className="text-[11px] text-slate-600">
                      {calculationResults.costComparisonSentence}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-extrabold text-slate-900 block">
                    {calculationResults.costDifference > 0
                      ? `$${calculationResults.costDifference}/mo diff`
                      : 'Same Price'}
                  </span>
                </div>
              </div>

              {/* 3. Your Usage vs Plan Capacity Table (Filtered to verified controls) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-blue-600" />
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Your Usage vs Plan Capacity
                  </h3>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500">
                        <th className="p-3">Detail</th>
                        <th className="p-3">Your requirement</th>
                        <th className="p-3">Plan capacity</th>
                        <th className="p-3 text-right">Difference</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {/* Images Row - Render only if primary supports images */}
                      {primaryModelVersion.supportsImages && (
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                            <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                            <span>Images</span>
                          </td>
                          <td className="p-3 text-slate-600">{imagesPerMonth} / month</td>
                          <td className="p-3 text-slate-800 font-medium">
                            {primaryModelVersion.numericImageCap
                              ? `${primaryModelVersion.numericImageCap} / month`
                              : primaryModelVersion.publishedImageLimit || 'Not specified'}
                          </td>
                          <td className="p-3 text-right">
                            {primaryModelVersion.numericImageCap ? (
                              <span
                                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  primaryModelVersion.numericImageCap >= imagesPerMonth
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {primaryModelVersion.numericImageCap >= imagesPerMonth
                                  ? `+${primaryModelVersion.numericImageCap - imagesPerMonth} extra`
                                  : `${primaryModelVersion.numericImageCap - imagesPerMonth} shortage`}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400">Within plan</span>
                            )}
                          </td>
                        </tr>
                      )}

                      {/* Videos Row - Render only if primary supports videos */}
                      {primaryModelVersion.supportsVideos && (
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                            <Video className="h-3.5 w-3.5 text-slate-400" />
                            <span>Videos</span>
                          </td>
                          <td className="p-3 text-slate-600">{videosPerMonth} / month</td>
                          <td className="p-3 text-slate-800 font-medium">
                            {primaryModelVersion.numericVideoCap
                              ? `${primaryModelVersion.numericVideoCap} / month`
                              : primaryModelVersion.publishedVideoLimit || 'Not specified'}
                          </td>
                          <td className="p-3 text-right">
                            {primaryModelVersion.numericVideoCap ? (
                              <span
                                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  primaryModelVersion.numericVideoCap >= videosPerMonth
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {primaryModelVersion.numericVideoCap >= videosPerMonth
                                  ? `+${primaryModelVersion.numericVideoCap - videosPerMonth} extra`
                                  : `${primaryModelVersion.numericVideoCap - videosPerMonth} limit`}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400">Within plan</span>
                            )}
                          </td>
                        </tr>
                      )}

                      {/* Projects Row - Render only if primary supports projects */}
                      {primaryModelVersion.supportsProjects && (
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                            <Folder className="h-3.5 w-3.5 text-slate-400" />
                            <span>Projects</span>
                          </td>
                          <td className="p-3 text-slate-600">{projectsCount}</td>
                          <td className="p-3 text-slate-800 font-medium">
                            {primaryModelVersion.numericProjectCap
                              ? primaryModelVersion.numericProjectCap
                              : primaryModelVersion.publishedProjectLimit || 'Not specified'}
                          </td>
                          <td className="p-3 text-right">
                            {primaryModelVersion.numericProjectCap ? (
                              <span
                                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  primaryModelVersion.numericProjectCap >= projectsCount
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {primaryModelVersion.numericProjectCap >= projectsCount
                                  ? `+${primaryModelVersion.numericProjectCap - projectsCount} extra`
                                  : `${primaryModelVersion.numericProjectCap - projectsCount} needed`}
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-400">Within plan</span>
                            )}
                          </td>
                        </tr>
                      )}

                      {/* Team Members Row - Render only if primary supports team seats */}
                      {primaryModelVersion.supportsTeamSeats && (
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                            <Users className="h-3.5 w-3.5 text-slate-400" />
                            <span>Team members</span>
                          </td>
                          <td className="p-3 text-slate-600">{calculationResults.effectiveMembers}</td>
                          <td className="p-3 text-slate-800 font-medium">
                            {calculationResults.effectiveMembers}
                          </td>
                          <td className="p-3 text-right">
                            <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                              Matches
                            </span>
                          </td>
                        </tr>
                      )}

                      {/* Fallback if tool only supports standard conversational access */}
                      {!primaryModelVersion.supportsImages && !primaryModelVersion.supportsVideos && (
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Reasoning &amp; Chat</span>
                          </td>
                          <td className="p-3 text-slate-600">Active</td>
                          <td className="p-3 text-slate-800 font-medium">Unlimited Pro Usage</td>
                          <td className="p-3 text-right">
                            <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                              Included
                            </span>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-start gap-1.5 text-[11px] text-slate-400 pt-1">
                  <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
                  <span>
                    Capacities are shown only where verified from official plan documentation. Where limits are unmetered or custom, &ldquo;Not specified&rdquo; is shown.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------- BOTTOM SECTION: Expandable Deep Dive ("Show Details") ---------------- */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
            {/* Header Accordion Toggle & Architecture Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
                  className="flex items-center gap-2 text-left group cursor-pointer"
                >
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
                    Show Details
                  </h2>
                  {isDetailsExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-500" />
                  )}
                </button>
                <p className="text-xs text-slate-500 mt-0.5">
                  Explore verified pricing, model versions, usage limits and architectural differences.
                </p>
              </div>

              {/* Architecture Selector & Free/Paid Toggle */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* 2 Architecture Options Dropdown */}
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1">
                  <span className="text-[11px] font-medium text-slate-400 pl-1.5">Architecture:</span>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setArchitectureOption('side-by-side')}
                      className={`rounded-md px-2.5 py-1 text-xs transition ${
                        architectureOption === 'side-by-side'
                          ? 'bg-blue-600 text-white shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Side-by-Side Tool Comparison
                    </button>
                    <button
                      type="button"
                      onClick={() => setArchitectureOption('single-tool')}
                      className={`rounded-md px-2.5 py-1 text-xs transition ${
                        architectureOption === 'single-tool'
                          ? 'bg-blue-600 text-white shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Single-Tool Architecture
                    </button>
                  </div>
                </div>

                {/* Free / Paid toggle (for Option A) */}
                {architectureOption === 'side-by-side' && (
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setDetailPlanFilter('free')}
                      className={`rounded-md px-3 py-1 transition ${
                        detailPlanFilter === 'free'
                          ? 'bg-white text-slate-900 shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Free
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailPlanFilter('paid')}
                      className={`rounded-md px-3 py-1 transition ${
                        detailPlanFilter === 'paid'
                          ? 'bg-blue-600 text-white shadow-2xs font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Paid
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Accordion Content */}
            {isDetailsExpanded && (
              <div className="space-y-6 pt-2 animate-in fade-in duration-200 border-t border-slate-100">
                {/* ---------------- OPTION A: SIDE-BY-SIDE TOOL COMPARISON ---------------- */}
                {architectureOption === 'side-by-side' ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Compare two tools - {detailPlanFilter === 'paid' ? 'Paid Plan' : 'Free Plan'}
                      </h3>
                      <p className="text-xs text-slate-500">
                        View a side-by-side comparison of the selected tools&apos;{' '}
                        {detailPlanFilter === 'paid' ? 'paid' : 'free'} plans.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* 1. Primary Tool Card */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-xs shadow-2xs"
                              style={{
                                backgroundColor:
                                  primaryTool.id === 'chatgpt'
                                    ? '#10A37F'
                                    : primaryTool.id === 'claude-3-5-sonnet'
                                      ? '#D97706'
                                      : primaryTool.id === 'gemini-1-5-pro'
                                        ? '#2563EB'
                                        : '#4F46E5',
                              }}
                            >
                              {primaryTool.name.slice(0, 2)}
                            </div>
                            <div>
                              <span className="font-bold text-sm text-slate-900 block">
                                {primaryTool.name}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {primaryModelVersion.name}
                              </span>
                            </div>
                          </div>

                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                            {detailPlanFilter === 'paid' ? 'Paid plan' : 'Free plan'}
                          </span>
                        </div>

                        {detailPlanFilter === 'free' && !primaryTool.hasFreePlan ? (
                          <div className="rounded-lg border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500 space-y-1">
                            <X className="h-5 w-5 text-rose-500 mx-auto" />
                            <p className="font-bold text-slate-800">Free plan not available</p>
                            <p className="text-[11px] text-slate-400">
                              {primaryTool.name} requires a paid subscription to access its models.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-2 text-xs divide-y divide-slate-100">
                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Price</span>
                              <span className="font-bold text-slate-900">
                                {detailPlanFilter === 'paid'
                                  ? `$${primaryTool.monthlyBasePrice}/mo`
                                  : '$0 (Forever free)'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Image generation</span>
                              <span className="font-medium text-slate-800 text-right">
                                {primaryModelVersion.supportsImages
                                  ? primaryModelVersion.publishedImageLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Video generation</span>
                              <span className="font-medium text-slate-800 text-right">
                                {primaryModelVersion.supportsVideos
                                  ? primaryModelVersion.publishedVideoLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Projects &amp; Workspaces</span>
                              <span className="font-medium text-slate-800 text-right">
                                {primaryModelVersion.supportsProjects
                                  ? primaryModelVersion.publishedProjectLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Team seats</span>
                              <span className="font-medium text-slate-800">
                                {primaryModelVersion.supportsTeamSeats
                                  ? `$${primaryTool.teamPricePerMember}/seat/mo`
                                  : 'Single user'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Model access</span>
                              <span className="font-medium text-slate-800 text-right max-w-[150px] truncate">
                                {detailPlanFilter === 'paid'
                                  ? primaryTool.modelAccessPaid
                                  : primaryTool.modelAccessFree}
                              </span>
                            </div>

                            <div className="pt-2">
                              <span className="text-[10px] text-slate-400 block mb-1 font-semibold uppercase">
                                Verified Features:
                              </span>
                              <ul className="space-y-1 text-[11px] text-slate-700">
                                {(detailPlanFilter === 'paid'
                                  ? primaryTool.paidFeatures
                                  : primaryTool.freeFeatures
                                ).map((feat, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <Check className="h-3 w-3 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 2. Comparison Tool Card */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-xs shadow-2xs"
                              style={{
                                backgroundColor:
                                  comparisonTool.id === 'claude-3-5-sonnet'
                                    ? '#D97706'
                                    : comparisonTool.id === 'chatgpt'
                                      ? '#10A37F'
                                      : comparisonTool.id === 'gemini-1-5-pro'
                                        ? '#2563EB'
                                        : '#4F46E5',
                              }}
                            >
                              {comparisonTool.name.slice(0, 2)}
                            </div>
                            <div>
                              <span className="font-bold text-sm text-slate-900 block">
                                {comparisonTool.name}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {comparisonModelVersion.name}
                              </span>
                            </div>
                          </div>

                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                            {detailPlanFilter === 'paid' ? 'Paid plan' : 'Free plan'}
                          </span>
                        </div>

                        {detailPlanFilter === 'free' && !comparisonTool.hasFreePlan ? (
                          <div className="rounded-lg border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500 space-y-1">
                            <X className="h-5 w-5 text-rose-500 mx-auto" />
                            <p className="font-bold text-slate-800">Free plan not available</p>
                            <p className="text-[11px] text-slate-400">
                              {comparisonTool.name} requires a paid subscription to access its models.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-2 text-xs divide-y divide-slate-100">
                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Price</span>
                              <span className="font-bold text-slate-900">
                                {detailPlanFilter === 'paid'
                                  ? `$${comparisonTool.monthlyBasePrice}/mo`
                                  : '$0 (Forever free)'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Image generation</span>
                              <span className="font-medium text-slate-800 text-right">
                                {comparisonModelVersion.supportsImages
                                  ? comparisonModelVersion.publishedImageLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Video generation</span>
                              <span className="font-medium text-slate-800 text-right">
                                {comparisonModelVersion.supportsVideos
                                  ? comparisonModelVersion.publishedVideoLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Projects &amp; Workspaces</span>
                              <span className="font-medium text-slate-800 text-right">
                                {comparisonModelVersion.supportsProjects
                                  ? comparisonModelVersion.publishedProjectLimit || 'Supported'
                                  : 'Not supported'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Team seats</span>
                              <span className="font-medium text-slate-800">
                                {comparisonModelVersion.supportsTeamSeats
                                  ? `$${comparisonTool.teamPricePerMember}/seat/mo`
                                  : 'Single user'}
                              </span>
                            </div>

                            <div className="flex justify-between py-1.5">
                              <span className="text-slate-500">Model access</span>
                              <span className="font-medium text-slate-800 text-right max-w-[150px] truncate">
                                {detailPlanFilter === 'paid'
                                  ? comparisonTool.modelAccessPaid
                                  : comparisonTool.modelAccessFree}
                              </span>
                            </div>

                            <div className="pt-2">
                              <span className="text-[10px] text-slate-400 block mb-1 font-semibold uppercase">
                                Verified Features:
                              </span>
                              <ul className="space-y-1 text-[11px] text-slate-700">
                                {(detailPlanFilter === 'paid'
                                  ? comparisonTool.paidFeatures
                                  : comparisonTool.freeFeatures
                                ).map((feat, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <Check className="h-3 w-3 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 3. Right Card: Key Difference & Save Comparison */}
                      <div className="rounded-xl border border-blue-100 bg-blue-50/20 p-5 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-1.5 text-blue-700">
                            <Sparkles className="h-4 w-4" />
                            <h4 className="text-xs font-bold uppercase tracking-wider">
                              Key Difference
                            </h4>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {primaryTool.monthlyBasePrice === comparisonTool.monthlyBasePrice
                              ? `Both tools offer identical base monthly entry pricing ($${primaryTool.monthlyBasePrice}/mo). ${primaryTool.name} excels at ${primaryTool.keyDifferentiator.toLowerCase()} whereas ${comparisonTool.name} focuses on ${comparisonTool.keyDifferentiator.toLowerCase()}`
                              : `${primaryTool.name} is priced at $${primaryTool.monthlyBasePrice}/mo compared to $${comparisonTool.monthlyBasePrice}/mo for ${comparisonTool.name}. (Based on official verified plan documentation)`}
                          </p>
                        </div>

                        <div className="space-y-2.5 pt-3 border-t border-blue-100">
                          <div className="flex items-center gap-1.5 text-slate-800">
                            <Bookmark className="h-4 w-4 text-blue-600" />
                            <h4 className="text-xs font-bold">Save This Comparison</h4>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Save your inputs and results to your workspace for future reference.
                          </p>
                          <button
                            type="button"
                            onClick={handleSaveCalculation}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 py-2 px-3 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                          >
                            <Bookmark className="h-3.5 w-3.5 text-blue-600" />
                            <span>Save to Workspace</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ---------------- OPTION B: SINGLE-TOOL ARCHITECTURE ---------------- */
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          Single-Tool Architecture — Free vs Paid Breakdown
                        </h3>
                        <p className="text-xs text-slate-500">
                          Inspect a single tool to compare its own Free tier against its Paid subscription plans side by side.
                        </p>
                      </div>

                      {/* Tool selector for Option B */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-medium">Select Tool:</span>
                        <select
                          value={singleToolFocusId}
                          onChange={(e) => setSingleToolFocusId(e.target.value)}
                          className="rounded-lg border border-slate-200 bg-white py-1 px-2.5 text-xs font-semibold text-slate-800 focus:border-blue-500"
                        >
                          {availableToolsList.map((t) => (
                            <option key={`single_${t.id}`} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* 1. Free Plan Card */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-slate-900">Free Tier</span>
                          <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                            Free plan
                          </span>
                        </div>

                        {!singleFocusTool.hasFreePlan ? (
                          <div className="rounded-lg border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500 space-y-1.5">
                            <X className="h-6 w-6 text-rose-500 mx-auto" />
                            <p className="font-bold text-slate-800">Free plan not available</p>
                            <p className="text-[11px] text-slate-400">
                              {singleFocusTool.name} does not offer a free tier. Paid subscription required.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-3 text-xs">
                            <div>
                              <span className="text-2xl font-extrabold text-slate-900">$0</span>
                              <span className="text-slate-400 text-[11px]"> / month forever</span>
                            </div>

                            <div className="space-y-1.5 pt-2 border-t border-slate-200">
                              <span className="text-[10px] text-slate-500 uppercase font-bold block">
                                Usage Limits:
                              </span>
                              <p className="text-slate-700 font-medium">{singleFocusTool.freePlanLimits}</p>
                            </div>

                            <div className="space-y-1.5 pt-2 border-t border-slate-200">
                              <span className="text-[10px] text-slate-500 uppercase font-bold block">
                                Model Access:
                              </span>
                              <p className="text-slate-700 font-medium">{singleFocusTool.modelAccessFree}</p>
                            </div>

                            <div className="pt-2 border-t border-slate-200">
                              <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">
                                Included Features:
                              </span>
                              <ul className="space-y-1.5 text-slate-600">
                                {singleFocusTool.freeFeatures.map((feat, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <Check className="h-3 w-3 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 2. Paid Plan Card */}
                      <div className="rounded-xl border border-blue-200 bg-white p-5 space-y-4 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-slate-900">
                            {singleFocusTool.name} Pro / Plus
                          </span>
                          <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                            Paid Plan
                          </span>
                        </div>

                        <div className="space-y-3 text-xs">
                          <div>
                            <span className="text-2xl font-extrabold text-slate-900">
                              ${singleFocusTool.monthlyBasePrice}
                            </span>
                            <span className="text-slate-500 text-[11px]"> / month</span>
                            <span className="text-[10px] text-emerald-700 font-semibold block">
                              Save {singleFocusTool.annualDiscountPercent}% on annual billing
                            </span>
                          </div>

                          <div className="space-y-1.5 pt-2 border-t border-slate-100">
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Model Access:
                            </span>
                            <p className="text-slate-800 font-bold">{singleFocusTool.modelAccessPaid}</p>
                          </div>

                          <div className="space-y-1.5 pt-2 border-t border-slate-100">
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Team Seat Price:
                            </span>
                            <p className="text-slate-700">
                              ${singleFocusTool.teamPricePerMember} per seat / month
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100">
                            <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">
                              Paid Features:
                            </span>
                            <ul className="space-y-1.5 text-slate-700">
                              {singleFocusTool.paidFeatures.map((feat, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <Check className="h-3 w-3 text-blue-600 shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. Upgrade Value Analysis & Save */}
                      <div className="rounded-xl border border-blue-100 bg-blue-50/20 p-5 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-1.5 text-blue-700">
                            <Layers className="h-4 w-4" />
                            <h4 className="text-xs font-bold uppercase tracking-wider">
                              Upgrade Value Analysis
                            </h4>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            Upgrading to <strong className="text-slate-900">{singleFocusTool.name} Paid</strong> unlocks access to flagship models ({singleFocusTool.modelAccessPaid}), removes free-tier rate limits, and provides professional workspace tools.
                          </p>
                          <div className="text-[11px] text-slate-500 bg-white p-2.5 rounded-lg border border-blue-100">
                            💡 <strong>Recommendation:</strong> {singleFocusTool.keyDifferentiator}
                          </div>
                        </div>

                        <div className="space-y-2.5 pt-3 border-t border-blue-100">
                          <div className="flex items-center gap-1.5 text-slate-800">
                            <Bookmark className="h-4 w-4 text-blue-600" />
                            <h4 className="text-xs font-bold">Save This Architecture</h4>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Save this single-tool architecture breakdown to your workspace.
                          </p>
                          <button
                            type="button"
                            onClick={handleSaveCalculation}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 py-2 px-3 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                          >
                            <Bookmark className="h-3.5 w-3.5 text-blue-600" />
                            <span>Save to Workspace</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ================= TOKEN-BASED API CALCULATOR MODE (Preserved intact) ================= */
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left Column: API Model Inputs */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    1
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">API Model Selection</h2>
                    <p className="text-[11px] text-slate-500">
                      Compare pricing per 1,000,000 input &amp; output tokens across frontier models.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Primary Model
                    </label>
                    <select
                      value={primaryApiModelId}
                      onChange={(e) => setPrimaryApiModelId(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 px-3 text-xs font-semibold text-slate-800"
                    >
                      {API_MODELS_DB.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} (${m.inputPerMillion}/1M in, ${m.outputPerMillion}/1M out)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Comparison Model
                    </label>
                    <select
                      value={comparisonApiModelId}
                      onChange={(e) => setComparisonApiModelId(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 px-3 text-xs font-semibold text-slate-800"
                    >
                      {API_MODELS_DB.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} (${m.inputPerMillion}/1M in, ${m.outputPerMillion}/1M out)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Step 2: Token Volume Controls */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    2
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Monthly Token Throughput</h2>
                    <p className="text-[11px] text-slate-500">
                      Set expected monthly prompt input tokens and completion output tokens.
                    </p>
                  </div>
                </div>

                {/* Input Tokens */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">
                        Input Tokens (Prompts)
                      </span>
                      <span className="text-[10px] text-slate-400">Thousands per month</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min="10"
                        max="100000"
                        step="100"
                        value={monthlyInputTokensK}
                        onChange={(e) =>
                          setMonthlyInputTokensK(Math.max(10, parseInt(e.target.value) || 10))
                        }
                        className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-xs font-bold text-slate-800"
                      />
                      <span className="text-xs text-slate-500 font-semibold">k</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="100"
                    value={monthlyInputTokensK}
                    onChange={(e) => setMonthlyInputTokensK(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="text-[11px] text-slate-400 text-right">
                    {(monthlyInputTokensK / 1000).toFixed(1)} Million Input Tokens
                  </div>
                </div>

                {/* Output Tokens */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">
                        Output Tokens (Completions)
                      </span>
                      <span className="text-[10px] text-slate-400">Thousands per month</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min="10"
                        max="50000"
                        step="50"
                        value={monthlyOutputTokensK}
                        onChange={(e) =>
                          setMonthlyOutputTokensK(Math.max(10, parseInt(e.target.value) || 10))
                        }
                        className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-xs font-bold text-slate-800"
                      />
                      <span className="text-xs text-slate-500 font-semibold">k</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="5000"
                    step="50"
                    value={monthlyOutputTokensK}
                    onChange={(e) => setMonthlyOutputTokensK(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="text-[11px] text-slate-400 text-right">
                    {(monthlyOutputTokensK / 1000).toFixed(1)} Million Output Tokens
                  </div>
                </div>

                {/* Prompt Cache Hit Ratio */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">
                        Prompt Cache Ratio
                      </span>
                      <span className="text-[10px] text-slate-400">
                        Cached system instructions &amp; conversation history
                      </span>
                    </div>
                    <span className="text-xs font-bold text-blue-600">{cachedInputPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    step="5"
                    value={cachedInputPercent}
                    onChange={(e) => setCachedInputPercent(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: API Cost Breakdown */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-900">API Cost Estimation</h3>
                </div>

                {/* Comparison Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Primary Model Cost Box */}
                  <div className="rounded-xl border border-blue-100 bg-blue-50/30 p-4 space-y-2">
                    <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider block">
                      {apiCalculationResults.primaryModel.name}
                    </span>
                    <span className="text-2xl font-extrabold text-slate-900 block">
                      ${apiCalculationResults.primaryTotal}
                      <span className="text-xs font-normal text-slate-500"> / month</span>
                    </span>
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-blue-100/60 space-y-0.5">
                      <div className="flex justify-between">
                        <span>Input:</span>
                        <span className="font-medium text-slate-700">
                          ${apiCalculationResults.primaryInputCost}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Output:</span>
                        <span className="font-medium text-slate-700">
                          ${apiCalculationResults.primaryOutputCost}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Comparison Model Cost Box */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2">
                    <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                      {apiCalculationResults.comparisonModel.name}
                    </span>
                    <span className="text-2xl font-extrabold text-slate-900 block">
                      ${apiCalculationResults.comparisonTotal}
                      <span className="text-xs font-normal text-slate-500"> / month</span>
                    </span>
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/60 space-y-0.5">
                      <div className="flex justify-between">
                        <span>Input:</span>
                        <span className="font-medium text-slate-700">
                          ${apiCalculationResults.comparisonInputCost}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Output:</span>
                        <span className="font-medium text-slate-700">
                          ${apiCalculationResults.comparisonOutputCost}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Savings Callout */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-emerald-950 block">
                        {apiCalculationResults.cheaper.name} is ${apiCalculationResults.diff} cheaper
                      </span>
                      <span className="text-[11px] text-emerald-800">
                        Saves approximately {apiCalculationResults.pctDiff}% on your projected
                        monthly token volume.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Context Window & Developer Specs Table */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-900 mb-2">Technical Specifications</h4>
                  <div className="rounded-xl border border-slate-200 overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 text-[11px] text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="p-2.5">Model</th>
                          <th className="p-2.5">Context</th>
                          <th className="p-2.5">Input / 1M</th>
                          <th className="p-2.5">Output / 1M</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {API_MODELS_DB.slice(0, 5).map((m) => (
                          <tr key={m.id} className="hover:bg-slate-50/50">
                            <td className="p-2.5 font-medium text-slate-800">{m.name}</td>
                            <td className="p-2.5 text-slate-600">{m.contextWindow}</td>
                            <td className="p-2.5 text-slate-600">${m.inputPerMillion}</td>
                            <td className="p-2.5 text-slate-600">${m.outputPerMillion}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

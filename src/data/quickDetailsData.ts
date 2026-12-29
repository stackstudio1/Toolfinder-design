export interface ModelVersionDetail {
  id: string;
  name: string;
  badge?: string;
  description: string;
  capabilities: string[];
  contextWindow: string;
  maxOutput: string;
  modalities: string;
  bestFor: string;
}

export interface FreePlanDetail {
  title: string;
  price: string;
  features: { text: string; supported: boolean }[];
  usageLimits: string;
  cardRequired: string;
  includedModels: string;
}

export interface PaidPlanDetail {
  id: string;
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaUrl?: string;
}

export interface IntelligenceMetric {
  title: string;
  rating: string;
  color: 'emerald' | 'blue' | 'amber' | 'slate';
  desc: string;
}

export interface IntelligenceSectionData {
  reasoning: IntelligenceMetric;
  speed: IntelligenceMetric;
  quality: IntelligenceMetric;
  bestForList: string[];
  limitationsList: string[];
}

export interface QuickDetailsToolData {
  toolId: string;
  name: string;
  provider: string;
  category: string;
  tagline: string;
  initials: string;
  color: string;
  pricingType: string;
  freePlanSummary: { price: string; note: string };
  entryPlanSummary: { price: string; note: string; isBestValue?: boolean };
  versions: ModelVersionDetail[];
  freePlan: FreePlanDetail;
  paidPlans: PaidPlanDetail[];
  intelligence: IntelligenceSectionData;
}

export const QUICK_DETAILS_CATALOG: Record<string, QuickDetailsToolData> = {
  chatgpt: {
    toolId: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    category: 'Conversational AI',
    tagline: 'OpenAI • AI Chatbot • Conversational AI',
    initials: 'CG',
    color: '#10A37F',
    pricingType: 'Subscription',
    freePlanSummary: { price: '$0 / month', note: '(limited access)' },
    entryPlanSummary: { price: '$20 / month', note: '(GPT-4o mini)' },
    versions: [
      {
        id: 'gpt-4o',
        name: 'GPT-4o',
        badge: 'Latest',
        description: 'Most capable model with advanced reasoning, vision and multimodal capabilities.',
        capabilities: ['Text + Image + Audio', '128K context window', 'High quality output'],
        contextWindow: '128,000 tokens',
        maxOutput: '16,384 tokens',
        modalities: 'Text, Image, Audio, Vision',
        bestFor: 'Complex reasoning, coding, multimodal tasks',
      },
      {
        id: 'gpt-4o-mini',
        name: 'GPT-4o mini',
        badge: 'Fast',
        description: 'Fastest and most cost-efficient small model for everyday tasks.',
        capabilities: ['Text + Vision', '128K context window', 'Ultra fast response'],
        contextWindow: '128,000 tokens',
        maxOutput: '16,384 tokens',
        modalities: 'Text, Image',
        bestFor: 'Quick answers, lightweight coding, high-volume tasks',
      },
      {
        id: 'gpt-4',
        name: 'GPT-4',
        description: 'Previous flagship model with robust reasoning capabilities.',
        capabilities: ['Text only', '8K context window', 'High reliability'],
        contextWindow: '8,192 tokens',
        maxOutput: '4,096 tokens',
        modalities: 'Text',
        bestFor: 'Legacy workflows, structured analysis',
      },
      {
        id: 'gpt-3.5',
        name: 'GPT-3.5',
        badge: 'Legacy',
        description: 'Fast legacy conversational model for simple prompts.',
        capabilities: ['Text only', '4K context window', 'Instant response'],
        contextWindow: '4,096 tokens',
        maxOutput: '2,048 tokens',
        modalities: 'Text',
        bestFor: 'Basic conversational queries',
      },
    ],
    freePlan: {
      title: 'Free',
      price: '$0 / month',
      features: [
        { text: 'Limited access to GPT-4o mini', supported: true },
        { text: 'Up to 10 messages per day', supported: true },
        { text: '50 MB file uploads', supported: true },
        { text: 'Web browsing (limited)', supported: true },
        { text: 'No access to GPT-4o (full)', supported: false },
      ],
      usageLimits: '10 messages/day',
      cardRequired: 'No',
      includedModels: 'GPT-4o mini',
    },
    paidPlans: [
      {
        id: 'plus',
        name: 'Plus',
        price: '$20 / month',
        popular: true,
        features: [
          'GPT-4o, GPT-4o mini, GPT-4',
          'Up to 80 messages/hours',
          'Higher file upload limits (512 MB)',
          'Image generation (DALL·E 3)',
          'Advanced data analysis',
          'Web browsing + plugins',
        ],
        ctaText: 'Get Plus',
      },
      {
        id: 'team',
        name: 'Team',
        price: '$25 / user / month',
        features: [
          'Everything in Plus',
          'Higher limits (2x)',
          'Team workspace',
          'Admin controls',
          'SAML SSO',
          'Usage analytics',
        ],
        ctaText: 'Get Team',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: 'Excellent',
        color: 'emerald',
        desc: 'Strong reasoning, logical thinking and complex problem solving',
      },
      speed: {
        title: 'Speed',
        rating: 'Very Fast',
        color: 'blue',
        desc: 'Responds quickly, especially with GPT-4o mini',
      },
      quality: {
        title: 'Output Quality',
        rating: 'High',
        color: 'blue',
        desc: 'Natural, accurate and well-structured responses',
      },
      bestForList: [
        'Content creation',
        'Coding & development',
        'Research & analysis',
        'General productivity',
      ],
      limitationsList: [
        'Limited free tier',
        'May occasionally be inaccurate',
        'Higher cost for advanced features',
      ],
    },
  },

  'claude-3-5-sonnet': {
    toolId: 'claude-3-5-sonnet',
    name: 'Claude',
    provider: 'Anthropic',
    category: 'Frontier AI Assistant',
    tagline: 'Anthropic • AI Assistant • Frontier Reasoning',
    initials: 'Cl',
    color: '#D97706',
    pricingType: 'Subscription',
    freePlanSummary: { price: '$0 / month', note: '(limited access)' },
    entryPlanSummary: { price: '$20 / month', note: '(Claude 3.5 Sonnet)' },
    versions: [
      {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        badge: 'Latest',
        description: "Anthropic's most intelligent model for complex reasoning, code, and nuanced human prose.",
        capabilities: ['Text + Code + Vision', '200K context window', 'State-of-the-art coding'],
        contextWindow: '200,000 tokens',
        maxOutput: '8,192 tokens',
        modalities: 'Text, Image, Code',
        bestFor: 'Software engineering, deep research, editorial writing',
      },
      {
        id: 'claude-3-5-haiku',
        name: 'Claude 3.5 Haiku',
        badge: 'Fast',
        description: 'Sub-second latency model with exceptional code and reasoning benchmarks.',
        capabilities: ['Text + Vision', '200K context window', 'Sub-second speed'],
        contextWindow: '200,000 tokens',
        maxOutput: '8,192 tokens',
        modalities: 'Text, Image',
        bestFor: 'Rapid classification, automated workflows, micro-agents',
      },
      {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        description: 'Deep reasoning model for open-ended writing and complex synthesis.',
        capabilities: ['Text + Vision', '200K context window', 'Deep analysis'],
        contextWindow: '200,000 tokens',
        maxOutput: '4,096 tokens',
        modalities: 'Text, Image',
        bestFor: 'High-context document analysis, creative prose',
      },
    ],
    freePlan: {
      title: 'Free',
      price: '$0 / month',
      features: [
        { text: 'Daily dynamic allowance for Sonnet', supported: true },
        { text: 'Interactive Artifacts sandbox', supported: true },
        { text: 'File & image upload support', supported: true },
        { text: 'Limited rate during peak hours', supported: false },
      ],
      usageLimits: 'Dynamic based on load',
      cardRequired: 'No',
      includedModels: 'Claude 3.5 Sonnet, Claude 3.5 Haiku',
    },
    paidPlans: [
      {
        id: 'claude-pro',
        name: 'Pro',
        price: '$20 / month',
        popular: true,
        features: [
          '5x usage of Free tier',
          'Priority capacity during peak traffic',
          'Artifacts live code & diagram execution',
          'Projects workspaces with shared knowledge',
        ],
        ctaText: 'Get Pro',
      },
      {
        id: 'claude-team',
        name: 'Team',
        price: '$25 / user / month',
        features: [
          'Everything in Pro',
          'Centralized billing & admin controls',
          'Early access to new features',
          'Shared project collaboration',
        ],
        ctaText: 'Get Team',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: 'Frontier',
        color: 'emerald',
        desc: 'Exceptional architectural logic and multi-step bug fixing',
      },
      speed: {
        title: 'Speed',
        rating: 'Fast',
        color: 'blue',
        desc: 'Consistent generation speed with instant streaming',
      },
      quality: {
        title: 'Output Quality',
        rating: 'Exceptional',
        color: 'emerald',
        desc: 'Human-like conversational nuance with zero robotic boilerplate',
      },
      bestForList: [
        'Complex software coding',
        'Nuanced editorial writing',
        'Academic synthesis',
        'Artifacts interactive apps',
      ],
      limitationsList: [
        'Rolling 5-hour messaging rate limits',
        'No native voice mode',
        'No direct internet browsing',
      ],
    },
  },

  'gemini-1-5-pro': {
    toolId: 'gemini-1-5-pro',
    name: 'Gemini',
    provider: 'Google',
    category: 'Multimodal AI',
    tagline: 'Google • Multimodal AI • Massive Context',
    initials: 'Gm',
    color: '#4285F4',
    pricingType: 'Subscription',
    freePlanSummary: { price: '$0 / month', note: '(limited access)' },
    entryPlanSummary: { price: '$19.99 / month', note: '(Gemini 1.5 Pro)', isBestValue: true },
    versions: [
      {
        id: 'gemini-1-5-pro',
        name: 'Gemini 1.5 Pro',
        badge: 'Best Value',
        description: 'Breakthrough multimodal model featuring a world-record 2,000,000 token context window.',
        capabilities: ['Text + Audio + Video + Code', '2M token context', 'Native multimodal reasoning'],
        contextWindow: '2,000,000 tokens',
        maxOutput: '8,192 tokens',
        modalities: 'Text, Image, Audio, Video, Code',
        bestFor: 'Ingesting entire books, 1hr video footage, huge codebases',
      },
      {
        id: 'gemini-1-5-flash',
        name: 'Gemini 1.5 Flash',
        badge: 'Fast',
        description: 'Lightweight model optimized for speed and cost-efficiency across multimodal tasks.',
        capabilities: ['Text + Video + Audio', '1M token context', 'Ultra-low latency'],
        contextWindow: '1,000,000 tokens',
        maxOutput: '8,192 tokens',
        modalities: 'Text, Image, Audio, Video',
        bestFor: 'High-frequency tasks, real-time audio parsing, large-scale summaries',
      },
    ],
    freePlan: {
      title: 'Free',
      price: '$0 / month',
      features: [
        { text: 'Access to Gemini 1.5 Flash & Pro quota', supported: true },
        { text: 'Google Workspace ecosystem integration', supported: true },
        { text: 'Real-time Google Search grounding', supported: true },
        { text: 'Google AI Studio developer access', supported: true },
      ],
      usageLimits: 'Generous daily quota',
      cardRequired: 'No',
      includedModels: 'Gemini 1.5 Flash, Gemini 1.5 Pro',
    },
    paidPlans: [
      {
        id: 'gemini-advanced',
        name: 'Advanced',
        price: '$19.99 / month',
        popular: true,
        features: [
          'Gemini 1.5 Pro with 1M context',
          'Integrated inside Gmail, Docs, Drive',
          '2 TB Google One cloud storage included',
          'Priority access to experimental features',
        ],
        ctaText: 'Get Advanced',
      },
      {
        id: 'workspace-ai',
        name: 'Workspace AI',
        price: '$24 / user / month',
        features: [
          'Enterprise data privacy (no training)',
          'Workspace team admin security',
          'Commercial indemnity',
          'Admin audit logs',
        ],
        ctaText: 'Get Workspace AI',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: 'High',
        color: 'blue',
        desc: 'Comprehensive multimodal reasoning across documents, video, and audio',
      },
      speed: {
        title: 'Speed',
        rating: 'Very Fast',
        color: 'blue',
        desc: 'Flash model provides industry-leading tokens-per-second throughput',
      },
      quality: {
        title: 'Output Quality',
        rating: 'High',
        color: 'blue',
        desc: 'Grounded in Google Search with verifiable live citations',
      },
      bestForList: [
        'Analyzing full 1hr video recordings',
        'Large codebase ingestion (2M tokens)',
        'Google Workspace integration',
        'Affordable API token scale',
      ],
      limitationsList: [
        'Prose can feel formal without system prompt customization',
        'Search grounding can occasionally over-summarize',
      ],
    },
  },

  'perplexity-ai': {
    toolId: 'perplexity-ai',
    name: 'Perplexity',
    provider: 'Perplexity AI',
    category: 'Answer Engine',
    tagline: 'Perplexity • AI Answer Engine • Verified Citations',
    initials: 'Px',
    color: '#0891B2',
    pricingType: 'Subscription',
    freePlanSummary: { price: '$0 / month', note: '(limited access)' },
    entryPlanSummary: { price: '$20 / month', note: '(Pro)' },
    versions: [
      {
        id: 'sonar-pro',
        name: 'Sonar Pro',
        badge: 'Latest',
        description: 'Frontier search engine model synthesizing live web data with reasoning steps and direct source links.',
        capabilities: ['Live Web Index', 'Pro Multi-Step Search', 'Inline source citations'],
        contextWindow: '128,000 tokens',
        maxOutput: '4,096 tokens',
        modalities: 'Text, Image uploads',
        bestFor: 'Fact-checked research, deep topic exploration, live market news',
      },
      {
        id: 'sonar',
        name: 'Sonar',
        badge: 'Fast',
        description: 'Standard fast search engine model for instant factual answers.',
        capabilities: ['Real-time Search', 'Instant citations', 'High throughput'],
        contextWindow: '32,000 tokens',
        maxOutput: '2,048 tokens',
        modalities: 'Text',
        bestFor: 'Everyday web queries, replacement for traditional search',
      },
    ],
    freePlan: {
      title: 'Free',
      price: '$0 / month',
      features: [
        { text: 'Unlimited standard Quick Searches', supported: true },
        { text: '5 Pro Searches per day', supported: true },
        { text: 'Collections & source bookmarking', supported: true },
        { text: 'No access to multi-model switching', supported: false },
      ],
      usageLimits: 'Unlimited quick, 5 pro/day',
      cardRequired: 'No',
      includedModels: 'Sonar',
    },
    paidPlans: [
      {
        id: 'perplexity-pro',
        name: 'Pro',
        price: '$20 / month',
        popular: true,
        features: [
          '300+ Pro Searches per day',
          'Switch between Claude 3.5 Sonnet, GPT-4o, Sonar',
          'Unlimited file uploads and analysis',
          '$5/mo API credits included',
        ],
        ctaText: 'Get Pro',
      },
      {
        id: 'perplexity-enterprise',
        name: 'Enterprise',
        price: '$40 / user / month',
        features: [
          'SOC2 compliance',
          'Single Sign-On (SSO)',
          'Zero data retention agreement',
          'Team collaboration spaces',
        ],
        ctaText: 'Get Enterprise',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: 'High',
        color: 'blue',
        desc: 'Multi-step query decomposition with structured source synthesis',
      },
      speed: {
        title: 'Speed',
        rating: 'Very Fast',
        color: 'blue',
        desc: 'Live web scraping and answer delivery under 2 seconds',
      },
      quality: {
        title: 'Output Quality',
        rating: 'Exceptional',
        color: 'emerald',
        desc: 'Highest factuality with verifiable links on every sentence',
      },
      bestForList: [
        'Replacing Google Search for research',
        'Finding verified academic papers',
        'Financial and competitive intelligence',
        'Fact-checking claims',
      ],
      limitationsList: [
        'Not specialized for creative long-form fiction',
        'Pro search quota gets consumed quickly on heavy research days',
      ],
    },
  },

  'midjourney-v6': {
    toolId: 'midjourney-v6',
    name: 'Midjourney',
    provider: 'Midjourney Inc.',
    category: 'Image Generation',
    tagline: 'Midjourney • Generative Vision • Editorial Photorealism',
    initials: 'MJ',
    color: '#020617',
    pricingType: 'Usage-based',
    freePlanSummary: { price: '$0 / month', note: '(limited generations)' },
    entryPlanSummary: { price: '$10 / month', note: '(Basic)' },
    versions: [
      {
        id: 'midjourney-v6-1',
        name: 'v6.1',
        badge: 'Latest',
        description: 'State-of-the-art visual model delivering unmatched cinematic lighting, textures, and prompt coherence.',
        capabilities: ['Photorealistic rendering', 'Accurate text generation', 'Character reference (--cref)'],
        contextWindow: '2048x2048 canvas',
        maxOutput: 'High-res image upscales',
        modalities: 'Text prompt, Image references',
        bestFor: 'Editorial photography, advertising visuals, concept art',
      },
      {
        id: 'niji-v6',
        name: 'Niji v6',
        description: 'Specialized fine-tuned model for Japanese anime, illustrative aesthetics, and manga design.',
        capabilities: ['Anime stylization', 'Expressive 2D colors', 'Dynamic action poses'],
        contextWindow: '2048x2048 canvas',
        maxOutput: 'High-res image upscales',
        modalities: 'Text prompt, Image references',
        bestFor: 'Game character design, comic illustrations, anime art',
      },
    ],
    freePlan: {
      title: 'Free / Trial',
      price: '$0 / month',
      features: [
        { text: 'Promotional limited generation trials (when active)', supported: true },
        { text: 'Public gallery browsing and prompt inspection', supported: true },
        { text: 'Community web showcase access', supported: true },
        { text: 'No persistent monthly generation quota', supported: false },
      ],
      usageLimits: 'Limited promotional trials only',
      cardRequired: 'Yes (for active generation)',
      includedModels: 'v6.1',
    },
    paidPlans: [
      {
        id: 'mj-basic',
        name: 'Basic',
        price: '$10 / month',
        features: [
          '3.3 fast GPU hours / month (~200 images)',
          'General commercial usage rights',
          'Access to member gallery',
        ],
        ctaText: 'Get Basic',
      },
      {
        id: 'mj-standard',
        name: 'Standard',
        price: '$30 / month',
        popular: true,
        features: [
          '15 fast GPU hours / month',
          'Unlimited Relaxed GPU generations',
          'Web generation interface access',
          'Style Tuner and parameter controls',
        ],
        ctaText: 'Get Standard',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: 'High',
        color: 'blue',
        desc: 'Translates abstract poetic descriptions into coherent visual compositions',
      },
      speed: {
        title: 'Speed',
        rating: 'Fast',
        color: 'blue',
        desc: 'Generates 4-quadrant high-resolution previews in ~30 seconds',
      },
      quality: {
        title: 'Output Quality',
        rating: 'Industry Best',
        color: 'emerald',
        desc: 'Highest aesthetic score and photographic realism in the generative AI industry',
      },
      bestForList: [
        'Cinematic product hero shots',
        'Architectural visualization',
        'Game concept and character art',
        'High-end marketing visual assets',
      ],
      limitationsList: [
        'No official REST API for programmatic developers',
        'No free permanent tier',
        'Discord or web UI only',
      ],
    },
  },
};

// Fallback helper to synthesize Quick Details data for ANY tool from SEEDED_TOOLS
export function getQuickDetailsForTool(tool: any): QuickDetailsToolData {
  if (QUICK_DETAILS_CATALOG[tool.id]) {
    return QUICK_DETAILS_CATALOG[tool.id];
  }

  const isFree = tool.pricingType === 'Free' || tool.pricingType === 'Open Source';
  const isBestVal = tool.id === 'gemini-1-5-pro' || tool.monthlyCost <= 10;

  return {
    toolId: tool.id,
    name: tool.name,
    provider: tool.provider,
    category: tool.category,
    tagline: `${tool.provider} • ${tool.category} • Verified AI Tool`,
    initials: tool.initials,
    color: tool.color,
    pricingType: tool.pricingType === 'Paid' ? 'Subscription' : tool.pricingType,
    freePlanSummary: {
      price: '$0 / month',
      note: isFree ? '(full open access)' : '(limited trial)',
    },
    entryPlanSummary: {
      price: tool.pricingText,
      note: `(${tool.models[0] || 'Standard'})`,
      isBestValue: isBestVal,
    },
    versions: (tool.models || [tool.name]).map((m: string, i: number) => ({
      id: `${tool.id}-v${i}`,
      name: m,
      badge: i === 0 ? 'Latest' : undefined,
      description: tool.description,
      capabilities: tool.features || ['Verified Model Execution'],
      contextWindow: tool.contextWindow || 'Standard session',
      maxOutput: '8,192 tokens',
      modalities: 'Text, Vision',
      bestFor: tool.reason,
    })),
    freePlan: {
      title: 'Free',
      price: '$0 / month',
      features: [
        { text: isFree ? 'Open community access' : 'Standard limited trial', supported: true },
        { text: 'Basic prompt queries', supported: true },
        { text: 'Community web interface', supported: true },
        { text: 'High throughput during peak load', supported: false },
      ],
      usageLimits: isFree ? 'Open source compute' : 'Standard daily limits',
      cardRequired: isFree ? 'No' : 'Optional',
      includedModels: tool.models[0] || tool.name,
    },
    paidPlans: [
      {
        id: `${tool.id}-pro`,
        name: 'Pro',
        price: tool.pricingText,
        popular: true,
        features: tool.features || ['Priority inference queue', 'Full context window'],
        ctaText: 'Get Pro',
      },
    ],
    intelligence: {
      reasoning: {
        title: 'Reasoning & Problem Solving',
        rating: tool.rating >= 4.8 ? 'Excellent' : 'High',
        color: tool.rating >= 4.8 ? 'emerald' : 'blue',
        desc: tool.reason,
      },
      speed: {
        title: 'Speed',
        rating: 'Fast',
        color: 'blue',
        desc: 'Consistent low-latency response',
      },
      quality: {
        title: 'Output Quality',
        rating: 'High',
        color: 'blue',
        desc: 'Verified benchmark consistency',
      },
      bestForList: tool.strengths || [tool.category],
      limitationsList: tool.cons || ['Standard quota caps apply'],
    },
  };
}

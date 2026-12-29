export type DataStatus = 'available' | 'unavailable' | 'unknown' | 'not_verified' | 'outdated';

export interface DataPoint<T> {
  value: T;
  status: DataStatus;
  source?: string;
  verifiedAt?: string;
  lastChecked?: string;
}

export type FactorType = 'number' | 'price' | 'boolean' | 'string' | 'list' | 'object';

export interface ComparisonFactor {
  id: string;
  key: string;
  name: string;
  description: string;
  category: 'Core' | 'Pricing' | 'Performance' | 'Technical' | 'Security & Governance';
  type: FactorType;
  unit?: string;
  sortable: boolean;
  comparable: boolean;
  higherIsBetter?: boolean;
  displayOrder: number;
}

export interface ModelVersion {
  id: string;
  name: string;
  version: string;
  status: 'active' | 'preview' | 'legacy';
  capabilities: string[];
  contextWindow: string;
  modalities: string[];
  reasoning: 'Basic' | 'Advanced' | 'Frontier';
  speed: number; // 0-100
  quality: number; // 0-100
  limits?: string;
  bestFor: string;
  releasedAt: string;
}

export interface StructuredPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  seats?: string;
  usage?: string;
  tokens?: string;
  credits?: string;
  includedModels: string[];
  features: string[];
  limits: string;
}

export interface StructuredPricing {
  currency: string;
  billingPeriods: ('monthly' | 'yearly')[];
  pricingType: 'Free' | 'Freemium' | 'Paid' | 'Open Source';
  freePlan: DataPoint<{ exists: boolean; description: string; limits: string }>;
  plans: StructuredPlan[];
  apiPricing: DataPoint<{ available: boolean; inputPer1kTokens?: string; outputPer1kTokens?: string; details: string }>;
  usagePricing: DataPoint<{ model: string; details: string }>;
  verifiedAt: string;
}

export interface StructuredFeature {
  id: string;
  name: string;
  supported: boolean;
  status: DataStatus;
  description: string;
  category: string;
}

export interface ComparisonProfile {
  toolId: string;
  overview: {
    tagline: string;
    primaryUseCase: string;
    targetAudience: string;
    verifiedAt: string;
  };
  ratings: {
    overall: number;
    performance: number;
    easeOfUse: number;
    support: number;
    verifiedReviewsCount: number;
  };
  pricing: StructuredPricing;
  models: ModelVersion[];
  features: StructuredFeature[];
  integrations: DataPoint<string[]>;
  performance: {
    latencyScore: number; // 0-100
    qualityScore: number; // 0-100
    throughputScore: number; // 0-100
    benchmarkRank: number;
  };
  privacy: {
    trainsOnUserData: DataPoint<boolean>;
    dataRetentionDays: DataPoint<number>;
    gdprCompliant: DataPoint<boolean>;
    hipaaAvailable: DataPoint<boolean>;
  };
  security: {
    soc2Certified: DataPoint<boolean>;
    samlSso: DataPoint<boolean>;
    auditLogs: DataPoint<boolean>;
    roleBasedAccess: DataPoint<boolean>;
  };
  api: {
    hasRestApi: DataPoint<boolean>;
    hasSdk: DataPoint<boolean>;
    rateLimits: string;
    latencyP95: string;
  };
  platforms: string[];
  customization: {
    customInstructions: boolean;
    fineTuning: boolean;
    mcpSupport: boolean;
  };
  useCases: string[];
  strengths: string[];
  limitations: string[];
  alternatives: string[];
  metadata: {
    lastChecked: string;
    verificationStatus: 'fully_verified' | 'partially_verified' | 'sample';
    confidenceScore: number; // 0-100
  };
}

export const COMPARISON_FACTORS: ComparisonFactor[] = [
  {
    id: 'factor_rating',
    key: 'rating',
    name: 'Rating',
    description: 'Verified founder and benchmark review score (out of 5.0)',
    category: 'Core',
    type: 'number',
    unit: '★',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 1,
  },
  {
    id: 'factor_performance',
    key: 'performance',
    name: 'Performance',
    description: 'Aggregated throughput, latency and compute performance index',
    category: 'Performance',
    type: 'number',
    unit: '/100',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 2,
  },
  {
    id: 'factor_speed',
    key: 'speed',
    name: 'Speed',
    description: 'Inference turnaround velocity score across benchmark prompts',
    category: 'Performance',
    type: 'number',
    unit: '/100',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 3,
  },
  {
    id: 'factor_quality',
    key: 'quality',
    name: 'Quality',
    description: 'Verified prompt adherence and reasoning benchmark index',
    category: 'Performance',
    type: 'number',
    unit: '/100',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 4,
  },
  {
    id: 'factor_features',
    key: 'features',
    name: 'Features',
    description: 'Number of active, verified production capabilities',
    category: 'Core',
    type: 'number',
    unit: 'features',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 5,
  },
  {
    id: 'factor_pricing',
    key: 'pricing',
    name: 'Pricing',
    description: 'Minimum monthly cost for paid production plans',
    category: 'Pricing',
    type: 'price',
    unit: '$/mo',
    sortable: true,
    comparable: true,
    higherIsBetter: false,
    displayOrder: 6,
  },
  {
    id: 'factor_value',
    key: 'value',
    name: 'Value',
    description: 'Cost-to-capability ratio and monthly compute allowances',
    category: 'Pricing',
    type: 'number',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 7,
  },
  {
    id: 'factor_privacy',
    key: 'privacy',
    name: 'Privacy',
    description: 'Guarantee that user inputs are not used for public model training',
    category: 'Security & Governance',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 8,
  },
  {
    id: 'factor_security',
    key: 'security',
    name: 'Security',
    description: 'Formal SOC2 Type II compliance and enterprise certification',
    category: 'Security & Governance',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 9,
  },
  {
    id: 'factor_models',
    key: 'models',
    name: 'Models',
    description: 'Supported model architectures, checkpoints and versions',
    category: 'Technical',
    type: 'list',
    sortable: false,
    comparable: true,
    displayOrder: 10,
  },
  {
    id: 'factor_integrations',
    key: 'integrations',
    name: 'Integrations',
    description: 'Direct first-party integrations with IDEs, SaaS and cloud suites',
    category: 'Technical',
    type: 'number',
    unit: 'apps',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 11,
  },
  {
    id: 'factor_api',
    key: 'api',
    name: 'API',
    description: 'Public REST/WebSocket APIs with programmatic developer access',
    category: 'Technical',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 12,
  },
  {
    id: 'factor_free_tier',
    key: 'freeTier',
    name: 'Free Tier',
    description: 'Availability of recurring free plan or open source weights',
    category: 'Pricing',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 13,
  },
  {
    id: 'factor_data_handling',
    key: 'dataHandling',
    name: 'Data Handling',
    description: 'Data retention policies, encryption standards, and GDPR compliance',
    category: 'Security & Governance',
    type: 'string',
    sortable: false,
    comparable: true,
    displayOrder: 14,
  },
  {
    id: 'factor_customization',
    key: 'customization',
    name: 'Customization',
    description: 'Support for Model Context Protocol, system steering, or fine-tuning',
    category: 'Technical',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 15,
  },
  {
    id: 'factor_platforms',
    key: 'platforms',
    name: 'Supported Platforms',
    description: 'Native operating systems, extensions, and web availability',
    category: 'Core',
    type: 'list',
    sortable: false,
    comparable: true,
    displayOrder: 16,
  },
  {
    id: 'factor_use_cases',
    key: 'useCases',
    name: 'Use Cases',
    description: 'Primary applications, domain specialization and industry fits',
    category: 'Core',
    type: 'list',
    sortable: false,
    comparable: true,
    displayOrder: 17,
  },
  {
    id: 'factor_best_for',
    key: 'bestFor',
    name: 'Best For',
    description: 'Ideal user persona, organization size, and workflow recommendation',
    category: 'Core',
    type: 'string',
    sortable: false,
    comparable: true,
    displayOrder: 18,
  },
  {
    id: 'factor_ease_of_use',
    key: 'easeOfUse',
    name: 'Ease of Use',
    description: 'User experience ergonomics, learning curve, and setup simplicity',
    category: 'Core',
    type: 'number',
    unit: '/100',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 19,
  },
  {
    id: 'factor_reliability',
    key: 'reliability',
    name: 'Reliability',
    description: 'Uptime history, incident frequency, and enterprise SLA guarantees',
    category: 'Performance',
    type: 'string',
    sortable: false,
    comparable: true,
    displayOrder: 20,
  },
  {
    id: 'factor_context_window',
    key: 'contextWindow',
    name: 'Context Window',
    description: 'Maximum token or temporal canvas capacity in single session',
    category: 'Technical',
    type: 'string',
    sortable: false,
    comparable: true,
    displayOrder: 21,
  },
  {
    id: 'factor_multimodal',
    key: 'multimodal',
    name: 'Multimodal',
    description: 'Cross-modal comprehension across text, vision, audio, and code',
    category: 'Technical',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 22,
  },
  {
    id: 'factor_reasoning',
    key: 'reasoning',
    name: 'Reasoning',
    description: 'Multi-step logic benchmark, tool planning, and code synthesis',
    category: 'Performance',
    type: 'number',
    unit: '/100',
    sortable: true,
    comparable: true,
    higherIsBetter: true,
    displayOrder: 23,
  },
  {
    id: 'factor_collaboration',
    key: 'collaboration',
    name: 'Collaboration',
    description: 'Multiplayer canvas, shared projects, team workspaces, and SSO',
    category: 'Core',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 24,
  },
  {
    id: 'factor_automation',
    key: 'automation',
    name: 'Automation',
    description: 'Agentic workflows, background jobs, webhooks, and headless actions',
    category: 'Technical',
    type: 'boolean',
    sortable: true,
    comparable: true,
    displayOrder: 25,
  },
];

export const TOOL_COMPARISON_PROFILES: Record<string, ComparisonProfile> = {
  sora: {
    toolId: 'sora',
    overview: {
      tagline: "OpenAI's breakthrough text-to-video diffusion engine",
      primaryUseCase: 'Cinematic video production, physics simulation, b-roll generation',
      targetAudience: 'Filmmakers, VFX artists, agency creatives',
      verifiedAt: '2025-02-15',
    },
    ratings: {
      overall: 4.9,
      performance: 96,
      easeOfUse: 90,
      support: 88,
      verifiedReviewsCount: 1420,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly'],
      pricingType: 'Paid',
      freePlan: {
        value: { exists: false, description: 'No persistent free tier', limits: 'Invite preview credits only' },
        status: 'available',
        verifiedAt: '2025-02-15',
      },
      plans: [
        {
          id: 'sora-plus',
          name: 'ChatGPT Plus Bundle',
          monthlyPrice: 20,
          yearlyPrice: 240,
          currency: 'USD',
          seats: '1',
          credits: '50 priority gens / mo',
          includedModels: ['Sora Turbo'],
          features: ['Up to 1080p generation', '5-second extensions', 'Camera pan control'],
          limits: 'Standard resolution queue',
        },
        {
          id: 'sora-pro',
          name: 'Sora Pro',
          monthlyPrice: 200,
          yearlyPrice: 2400,
          currency: 'USD',
          seats: '1',
          credits: '500 priority gens / mo',
          includedModels: ['Sora Turbo', 'Sora v1 High Res'],
          features: ['Native 1080p at 60fps', 'Unlimited relaxed generations', 'Commercial license'],
          limits: 'Max 20s continuous render',
        },
      ],
      apiPricing: {
        value: { available: true, details: '$0.15 per rendered second (1080p)' },
        status: 'available',
        verifiedAt: '2025-02-10',
      },
      usagePricing: {
        value: { model: 'Sora Turbo', details: 'Pay per compute second' },
        status: 'available',
      },
      verifiedAt: '2025-02-15',
    },
    models: [
      {
        id: 'sora-turbo',
        name: 'Sora Turbo',
        version: 'v1.2',
        status: 'active',
        capabilities: ['Text-to-Video', 'Image-to-Video', 'Video Extension', 'Looping'],
        contextWindow: '1080p 60fps, 20s duration',
        modalities: ['Text', 'Image', 'Video'],
        reasoning: 'Advanced',
        speed: 88,
        quality: 96,
        bestFor: 'Rapid video storyboarding and cinematic b-roll',
        releasedAt: '2024-12-10',
      },
      {
        id: 'sora-hq',
        name: 'Sora High-Fidelity',
        version: 'v1.0',
        status: 'active',
        capabilities: ['Physics Simulation', 'Complex 3D Coherence', 'Ultra-realistic human motion'],
        contextWindow: '1080p 30fps',
        modalities: ['Text', 'Video'],
        reasoning: 'Frontier',
        speed: 72,
        quality: 98,
        bestFor: 'Final broadcast VFX and commercial advertising shots',
        releasedAt: '2024-09-01',
      },
    ],
    features: [
      { id: 'f1', name: 'Photorealistic 1080p Output', supported: true, status: 'available', description: 'Native 1920x1080 video generation', category: 'Resolution' },
      { id: 'f2', name: 'Temporal Consistency', supported: true, status: 'available', description: 'Keeps characters and objects persistent across frames', category: 'Physics' },
      { id: 'f3', name: 'Camera Motion Controls', supported: true, status: 'available', description: 'Pan, zoom, tilt, dynamic trajectory guidance', category: 'Controls' },
      { id: 'f4', name: 'Lip Sync & Audio', supported: false, status: 'unavailable', description: 'Voice and dialogue synchronization', category: 'Audio' },
      { id: 'f5', name: 'Commercial Rights', supported: true, status: 'available', description: 'Ownership of generated video assets on paid plans', category: 'Legal' },
    ],
    integrations: {
      value: ['ChatGPT', 'OpenAI Platform API'],
      status: 'available',
    },
    performance: {
      latencyScore: 78,
      qualityScore: 97,
      throughputScore: 82,
      benchmarkRank: 1,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', verifiedAt: '2025-01-20' },
      dataRetentionDays: { value: 30, status: 'available' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: false, status: 'unavailable' },
    },
    security: {
      soc2Certified: { value: true, status: 'available' },
      samlSso: { value: true, status: 'available' },
      auditLogs: { value: true, status: 'available' },
      roleBasedAccess: { value: true, status: 'available' },
    },
    api: {
      hasRestApi: { value: true, status: 'available' },
      hasSdk: { value: true, status: 'available' },
      rateLimits: '10 concurrent video jobs',
      latencyP95: '~45 seconds for 5s clip',
    },
    platforms: ['Web', 'API'],
    customization: {
      customInstructions: false,
      fineTuning: false,
      mcpSupport: false,
    },
    useCases: ['Commercial Advertising', 'Film Previsualization', 'Social Video Marketing', 'Product Demo Visuals'],
    strengths: ['Unmatched spatial depth and realistic physics', 'High resolution rendering', 'Complex motion understanding'],
    limitations: ['High compute wait times on complex prompts', 'No native audio or lip-sync generation'],
    alternatives: ['runway-gen3', 'pika-2', 'kling-ai'],
    metadata: {
      lastChecked: '2025-02-18',
      verificationStatus: 'fully_verified',
      confidenceScore: 94,
    },
  },

  chatgpt: {
    toolId: 'chatgpt',
    overview: {
      tagline: 'Industry benchmark conversational intelligence with multimodal Canvas workspace',
      primaryUseCase: 'General problem solving, coding, reasoning, document synthesis, automation',
      targetAudience: 'Founders, software engineers, writers, operational teams',
      verifiedAt: '2025-02-14',
    },
    ratings: {
      overall: 4.9,
      performance: 95,
      easeOfUse: 98,
      support: 92,
      verifiedReviewsCount: 9840,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly', 'yearly'],
      pricingType: 'Freemium',
      freePlan: {
        value: { exists: true, description: 'Free access to GPT-4o mini and standard GPT-4o quota', limits: 'Rate-limited during peak hours' },
        status: 'available',
        verifiedAt: '2025-02-14',
      },
      plans: [
        {
          id: 'cg-free',
          name: 'Free Plan',
          monthlyPrice: 0,
          yearlyPrice: 0,
          currency: 'USD',
          seats: '1',
          tokens: 'Standard allowance',
          includedModels: ['GPT-4o mini', 'GPT-4o (limited)'],
          features: ['Web search', 'Vision upload', 'Canvas code editor', 'Custom GPTs access'],
          limits: 'Rate limit fallback to mini',
        },
        {
          id: 'cg-plus',
          name: 'ChatGPT Plus',
          monthlyPrice: 20,
          yearlyPrice: 240,
          currency: 'USD',
          seats: '1',
          tokens: 'High tier allowance',
          includedModels: ['GPT-4o', 'o1-preview', 'o1-mini', 'Advanced Voice'],
          features: ['Advanced Voice Mode', 'DALL-E 3 image generation', 'Higher messaging limits', 'o1 reasoning'],
          limits: 'o1 rate limits apply per week',
        },
        {
          id: 'cg-team',
          name: 'ChatGPT Team',
          monthlyPrice: 30,
          yearlyPrice: 300,
          currency: 'USD',
          seats: '2+',
          tokens: 'Unlimited standard + high o1 quota',
          includedModels: ['GPT-4o', 'o1', 'Canvas Workspace'],
          features: ['Admin console', 'Zero data training guarantee', 'Shared custom GPTs workspace'],
          limits: 'Annual or monthly per seat',
        },
      ],
      apiPricing: {
        value: { available: true, inputPer1kTokens: '$0.0025 (GPT-4o)', outputPer1kTokens: '$0.0100', details: 'Full OpenAI API access with batch API discounts' },
        status: 'available',
        verifiedAt: '2025-02-10',
      },
      usagePricing: {
        value: { model: 'GPT-4o / o1', details: 'Pay-per-token API available' },
        status: 'available',
      },
      verifiedAt: '2025-02-14',
    },
    models: [
      {
        id: 'gpt-4o',
        name: 'GPT-4o',
        version: '2024-11-20',
        status: 'active',
        capabilities: ['Text', 'Code', 'Vision', 'Voice Audio', 'Image Generation'],
        contextWindow: '128k tokens',
        modalities: ['Text', 'Vision', 'Audio'],
        reasoning: 'Frontier',
        speed: 94,
        quality: 95,
        bestFor: 'Fast multimodal interactions, web search, code writing',
        releasedAt: '2024-05-13',
      },
      {
        id: 'o1',
        name: 'o1 Reasoning',
        version: 'v1.0',
        status: 'active',
        capabilities: ['Deep Chain-of-Thought', 'Advanced Mathematics', 'Competitive Programming', 'System Architecture'],
        contextWindow: '128k tokens (64k output)',
        modalities: ['Text', 'Vision'],
        reasoning: 'Frontier',
        speed: 70,
        quality: 99,
        bestFor: 'Hard architectural logic, cryptography, science problem solving',
        releasedAt: '2024-09-12',
      },
    ],
    features: [
      { id: 'f1', name: 'Canvas Code & Document Editor', supported: true, status: 'available', description: 'Side-by-side collaborative drafting & debugging canvas', category: 'Workspace' },
      { id: 'f2', name: 'Real-time Web Search Grounding', supported: true, status: 'available', description: 'Live search index with clickable sources', category: 'Search' },
      { id: 'f3', name: 'Advanced Voice Mode', supported: true, status: 'available', description: 'Native audio speech-to-speech with natural cadence', category: 'Voice' },
      { id: 'f4', name: 'Custom GPTs Ecosystem', supported: true, status: 'available', description: 'Shareable specialized bots with private actions and knowledge', category: 'Extensibility' },
      { id: 'f5', name: 'Zero Data Training on Team/Enterprise', supported: true, status: 'available', description: 'Strict privacy guarantee for corporate codebases', category: 'Privacy' },
    ],
    integrations: {
      value: ['Google Drive', 'Microsoft OneDrive', 'GitHub', 'Zapier', 'Notion', 'Slack'],
      status: 'available',
    },
    performance: {
      latencyScore: 94,
      qualityScore: 96,
      throughputScore: 98,
      benchmarkRank: 1,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', source: 'Team/Pro privacy toggle' },
      dataRetentionDays: { value: 30, status: 'available' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: true, status: 'available', source: 'Enterprise BAA' },
    },
    security: {
      soc2Certified: { value: true, status: 'available' },
      samlSso: { value: true, status: 'available' },
      auditLogs: { value: true, status: 'available' },
      roleBasedAccess: { value: true, status: 'available' },
    },
    api: {
      hasRestApi: { value: true, status: 'available' },
      hasSdk: { value: true, status: 'available' },
      rateLimits: '10,000 RPM (Tier 5)',
      latencyP95: '~350ms first token',
    },
    platforms: ['Web', 'macOS', 'Windows', 'iOS', 'Android'],
    customization: {
      customInstructions: true,
      fineTuning: true,
      mcpSupport: false,
    },
    useCases: ['Coding & Debugging', 'Operational Automation', 'Market Research', 'Writing & Communications'],
    strengths: ['Massive ecosystem with thousands of third-party actions', 'Superior multimodal speed', 'o1 frontier reasoning for math and code'],
    limitations: ['Pro quota rate limits during busy global work hours'],
    alternatives: ['claude-3-5-sonnet', 'perplexity-ai', 'cursor'],
    metadata: {
      lastChecked: '2025-02-17',
      verificationStatus: 'fully_verified',
      confidenceScore: 98,
    },
  },

  'claude-3-5-sonnet': {
    toolId: 'claude-3-5-sonnet',
    overview: {
      tagline: "Anthropic's state-of-the-art model for nuanced writing, complex reasoning, and code",
      primaryUseCase: 'Production software development, technical writing, academic research, computer automation',
      targetAudience: 'Software developers, product designers, quantitative researchers',
      verifiedAt: '2025-02-16',
    },
    ratings: {
      overall: 4.9,
      performance: 97,
      easeOfUse: 94,
      support: 90,
      verifiedReviewsCount: 8210,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly'],
      pricingType: 'Freemium',
      freePlan: {
        value: { exists: true, description: 'Free tier with daily messaging tokens for Claude 3.5 Sonnet', limits: 'Periodic cooldowns under load' },
        status: 'available',
        verifiedAt: '2025-02-16',
      },
      plans: [
        {
          id: 'claude-free',
          name: 'Claude Free',
          monthlyPrice: 0,
          yearlyPrice: 0,
          currency: 'USD',
          seats: '1',
          tokens: 'Daily dynamic allowance',
          includedModels: ['Claude 3.5 Sonnet', 'Claude 3.5 Haiku'],
          features: ['Artifacts workspace', 'Document & image upload', 'Projects viewer'],
          limits: 'Standard rate caps',
        },
        {
          id: 'claude-pro',
          name: 'Claude Pro',
          monthlyPrice: 20,
          yearlyPrice: 240,
          currency: 'USD',
          seats: '1',
          tokens: '5x usage of Free',
          includedModels: ['Claude 3.5 Sonnet', 'Claude 3 Opus', 'Claude 3.5 Haiku'],
          features: ['Artifacts live React/SVG rendering', 'Projects knowledge base', 'Priority capacity during peak hours'],
          limits: 'Usage refreshes every 5 hours',
        },
        {
          id: 'claude-team',
          name: 'Claude Team',
          monthlyPrice: 30,
          yearlyPrice: 300,
          currency: 'USD',
          seats: '5+ min',
          tokens: 'Higher rate limits + team sharing',
          includedModels: ['Claude 3.5 Sonnet', 'Claude 3.5 Haiku'],
          features: ['Team document projects', 'Admin billing console', 'Early feature access'],
          limits: 'Minimum 5 seats required',
        },
      ],
      apiPricing: {
        value: { available: true, inputPer1kTokens: '$0.0030 (Sonnet)', outputPer1kTokens: '$0.0150', details: 'Anthropic Messages API with Prompt Caching (90% discount on cache reads)' },
        status: 'available',
        verifiedAt: '2025-02-12',
      },
      usagePricing: {
        value: { model: 'Claude 3.5 Sonnet', details: 'Prompt caching drops input cost to $0.0003/1k' },
        status: 'available',
      },
      verifiedAt: '2025-02-16',
    },
    models: [
      {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        version: 'v2 (2024-10-22)',
        status: 'active',
        capabilities: ['Code Generation', 'Computer Use GUI Automation', 'Interactive Artifacts', 'Visual Diagramming'],
        contextWindow: '200k tokens',
        modalities: ['Text', 'Vision'],
        reasoning: 'Frontier',
        speed: 92,
        quality: 98,
        bestFor: 'Writing high-quality bug-free software code and editorial prose',
        releasedAt: '2024-10-22',
      },
      {
        id: 'claude-3-5-haiku',
        name: 'Claude 3.5 Haiku',
        version: 'v1.0',
        status: 'active',
        capabilities: ['Sub-second latency', 'High throughput classification', 'Data extraction'],
        contextWindow: '200k tokens',
        modalities: ['Text', 'Vision'],
        reasoning: 'Advanced',
        speed: 99,
        quality: 91,
        bestFor: 'High-frequency micro-agents and data parsing',
        releasedAt: '2024-11-04',
      },
    ],
    features: [
      { id: 'f1', name: 'Interactive Artifacts Sandbox', supported: true, status: 'available', description: 'Live React, HTML, Mermaid diagrams executed in side window', category: 'Workspace' },
      { id: 'f2', name: 'Computer Use API Capability', supported: true, status: 'available', description: 'Can operate desktop mouse clicks, keystrokes, and browser navigation', category: 'Automation' },
      { id: 'f3', name: 'Prompt Caching (90% savings)', supported: true, status: 'available', description: 'Caches static book/code context for ultra-cheap iterative queries', category: 'API' },
      { id: 'f4', name: '200,000 Token Context Window', supported: true, status: 'available', description: 'Ingests hundreds of pages or complete small codebases at once', category: 'Technical' },
      { id: 'f5', name: 'Natural Prose Tone', supported: true, status: 'available', description: 'Avoids robotic clichés and standard AI disclaimers', category: 'Writing' },
    ],
    integrations: {
      value: ['GitHub', 'VS Code (via Cline/Cursor)', 'Zapier', 'Amazon Bedrock', 'Google Cloud Vertex AI'],
      status: 'available',
    },
    performance: {
      latencyScore: 92,
      qualityScore: 98,
      throughputScore: 95,
      benchmarkRank: 1,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', source: 'Zero training on user inputs by default' },
      dataRetentionDays: { value: 30, status: 'available' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: true, status: 'available', source: 'Commercial BAA agreement' },
    },
    security: {
      soc2Certified: { value: true, status: 'available' },
      samlSso: { value: true, status: 'available' },
      auditLogs: { value: true, status: 'available' },
      roleBasedAccess: { value: true, status: 'available' },
    },
    api: {
      hasRestApi: { value: true, status: 'available' },
      hasSdk: { value: true, status: 'available' },
      rateLimits: '400,000 TPM standard',
      latencyP95: '~420ms first token',
    },
    platforms: ['Web', 'macOS', 'iOS', 'Android', 'API'],
    customization: {
      customInstructions: true,
      fineTuning: false,
      mcpSupport: true,
    },
    useCases: ['Full-Stack Development', 'System Architecture Design', 'Scholarly Writing', 'Complex Data Extraction'],
    strengths: ['The recognized standard for code generation benchmarks', 'Natural human prose tone', 'Native Computer Use capability'],
    limitations: ['Strict 5-hour rolling session cap on Pro tier during heavy code refactoring'],
    alternatives: ['cursor', 'chatgpt', 'claude-dev'],
    metadata: {
      lastChecked: '2025-02-18',
      verificationStatus: 'fully_verified',
      confidenceScore: 99,
    },
  },

  cursor: {
    toolId: 'cursor',
    overview: {
      tagline: 'AI-first code editor fork of VS Code with codebase-wide indexing and Composer agent',
      primaryUseCase: 'Full-stack software engineering, multi-file refactoring, terminal debugging',
      targetAudience: 'Professional software developers, full-stack founders, engineering teams',
      verifiedAt: '2025-02-17',
    },
    ratings: {
      overall: 4.9,
      performance: 96,
      easeOfUse: 95,
      support: 89,
      verifiedReviewsCount: 6540,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly', 'yearly'],
      pricingType: 'Freemium',
      freePlan: {
        value: { exists: true, description: '14-day Pro trial followed by 50 slow premium requests and 2,000 autocomplete completions/mo', limits: 'Slow queue for frontier models' },
        status: 'available',
        verifiedAt: '2025-02-17',
      },
      plans: [
        {
          id: 'cursor-free',
          name: 'Hobby',
          monthlyPrice: 0,
          yearlyPrice: 0,
          currency: 'USD',
          seats: '1',
          credits: '50 premium requests',
          includedModels: ['Cursor-Fast', 'GPT-4o mini'],
          features: ['Copilot++ autocomplete', 'Standard chat', 'Git integration'],
          limits: 'Rate-limited Composer',
        },
        {
          id: 'cursor-pro',
          name: 'Pro',
          monthlyPrice: 20,
          yearlyPrice: 192,
          currency: 'USD',
          seats: '1',
          credits: '500 fast premium requests / mo',
          includedModels: ['Claude 3.5 Sonnet', 'GPT-4o', 'o1-preview', 'Cursor-Fast'],
          features: ['Composer multi-file agent', 'Unlimited slow requests', 'Codebase index embeddings', 'Terminal auto-debugging'],
          limits: 'Overages billed per request after 500 fast calls',
        },
        {
          id: 'cursor-business',
          name: 'Business',
          monthlyPrice: 40,
          yearlyPrice: 384,
          currency: 'USD',
          seats: '2+',
          credits: 'Unlimited team requests',
          includedModels: ['Claude 3.5 Sonnet', 'GPT-4o'],
          features: ['Enforced privacy mode', 'Centralized team billing', 'Admin dashboard', 'SOC2 reporting'],
          limits: 'Per seat monthly billing',
        },
      ],
      apiPricing: {
        value: { available: false, details: 'Bring-Your-Own-Key (BYOK) supported for OpenAI, Anthropic, and Google' },
        status: 'available',
        verifiedAt: '2025-02-12',
      },
      usagePricing: {
        value: { model: 'Optional BYO Key', details: 'Direct billing to Anthropic / OpenAI' },
        status: 'available',
      },
      verifiedAt: '2025-02-17',
    },
    models: [
      {
        id: 'cursor-composer-sonnet',
        name: 'Composer (Claude 3.5 Sonnet)',
        version: 'v2.1',
        status: 'active',
        capabilities: ['Multi-file generation', 'Direct git diff application', 'Terminal command execution'],
        contextWindow: 'Codebase vector index (100k+ lines)',
        modalities: ['Text', 'Code', 'Image mockups'],
        reasoning: 'Frontier',
        speed: 91,
        quality: 98,
        bestFor: 'Implementing multi-file features and end-to-end refactors',
        releasedAt: '2024-11-15',
      },
      {
        id: 'cursor-fast',
        name: 'Cursor-Fast',
        version: 'v1.4',
        status: 'active',
        capabilities: ['Sub-100ms multi-line tab completion', 'Instant doc lookup'],
        contextWindow: 'File context',
        modalities: ['Code'],
        reasoning: 'Advanced',
        speed: 99,
        quality: 92,
        bestFor: 'Fluid typing and predictive code insertion',
        releasedAt: '2024-08-01',
      },
    ],
    features: [
      { id: 'f1', name: 'Composer Multi-file Agent (Cmd+I)', supported: true, status: 'available', description: 'Edits, creates, and refactors dozens of files in one prompt', category: 'Agent' },
      { id: 'f2', name: 'Deep Codebase Indexing', supported: true, status: 'available', description: 'Local embeddings index entire repo for accurate cross-file imports', category: 'Indexing' },
      { id: 'f3', name: 'Terminal Auto-Debugging', supported: true, status: 'available', description: 'Detects build/lint errors in shell and suggests 1-click fixes', category: 'Terminal' },
      { id: 'f4', name: 'Full VS Code Extension Compatibility', supported: true, status: 'available', description: 'Zero switching cost from existing extensions and themes', category: 'Ecosystem' },
      { id: 'f5', name: 'Privacy Mode Guarantee', supported: true, status: 'available', description: 'Code is never stored on servers or used for training', category: 'Privacy' },
    ],
    integrations: {
      value: ['VS Code Extensions', 'Git', 'GitHub', 'Terminal', 'Docker'],
      status: 'available',
    },
    performance: {
      latencyScore: 96,
      qualityScore: 97,
      throughputScore: 94,
      benchmarkRank: 1,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', source: 'Privacy Mode toggle' },
      dataRetentionDays: { value: 0, status: 'available', source: 'Zero code persistence in Privacy Mode' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: false, status: 'unavailable' },
    },
    security: {
      soc2Certified: { value: true, status: 'available' },
      samlSso: { value: true, status: 'available' },
      auditLogs: { value: true, status: 'available' },
      roleBasedAccess: { value: true, status: 'available' },
    },
    api: {
      hasRestApi: { value: false, status: 'unavailable' },
      hasSdk: { value: false, status: 'unavailable' },
      rateLimits: 'N/A (Desktop IDE client)',
      latencyP95: '<100ms for Copilot++',
    },
    platforms: ['macOS', 'Windows', 'Linux'],
    customization: {
      customInstructions: true,
      fineTuning: false,
      mcpSupport: false,
    },
    useCases: ['Production Software Development', 'Framework Migration', 'Legacy Codebase Refactoring', 'Fast Prototyping'],
    strengths: ['Unbeatable developer ergonomics and diff application', 'Multi-file Composer agent saves hours per sprint', 'Deep codebase understanding'],
    limitations: ['500 fast requests can be used up within 2 weeks by heavy daily developers'],
    alternatives: ['claude-dev', 'copilot', 'bolt-new'],
    metadata: {
      lastChecked: '2025-02-18',
      verificationStatus: 'fully_verified',
      confidenceScore: 96,
    },
  },

  'runway-gen3': {
    toolId: 'runway-gen3',
    overview: {
      tagline: 'Cinematic video generation suite with precision director controls and Act-One motion capture',
      primaryUseCase: 'VFX production, marketing commercials, music videos, animation motion capture',
      targetAudience: 'Hollywood VFX studios, motion designers, commercial directors',
      verifiedAt: '2025-02-15',
    },
    ratings: {
      overall: 4.8,
      performance: 94,
      easeOfUse: 91,
      support: 88,
      verifiedReviewsCount: 3840,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly', 'yearly'],
      pricingType: 'Paid',
      freePlan: {
        value: { exists: true, description: '125 one-time free credits on signup', limits: 'Watermarked 720p output' },
        status: 'available',
        verifiedAt: '2025-02-15',
      },
      plans: [
        {
          id: 'rw-standard',
          name: 'Standard',
          monthlyPrice: 15,
          yearlyPrice: 144,
          currency: 'USD',
          seats: '1',
          credits: '625 credits / mo',
          includedModels: ['Gen-3 Alpha Turbo'],
          features: ['Up to 4K upscaling', 'Remove watermarks', 'Motion brush'],
          limits: 'Gen-3 costs 10 credits / sec',
        },
        {
          id: 'rw-pro',
          name: 'Pro Plan',
          monthlyPrice: 35,
          yearlyPrice: 336,
          currency: 'USD',
          seats: '1',
          credits: '2,250 credits / mo',
          includedModels: ['Gen-3 Alpha', 'Gen-3 Alpha Turbo', 'Act-One'],
          features: ['Act-One performance capture', 'Lip sync audio', 'Priority render queue', 'Custom voice cloning'],
          limits: 'Additional credits purchase required beyond limit',
        },
        {
          id: 'rw-unlimited',
          name: 'Unlimited',
          monthlyPrice: 95,
          yearlyPrice: 912,
          currency: 'USD',
          seats: '1',
          credits: 'Unlimited relaxed generations',
          includedModels: ['Gen-3 Alpha Turbo', 'Gen-2'],
          features: ['Unlimited relaxed generation', '2,250 fast credits', 'Enterprise rights'],
          limits: 'Relaxed queue during heavy platform load',
        },
      ],
      apiPricing: {
        value: { available: true, details: '$0.05 per Gen-3 Turbo second generated' },
        status: 'available',
        verifiedAt: '2025-02-10',
      },
      usagePricing: {
        value: { model: 'Gen-3 API', details: 'Volume tiered enterprise pricing' },
        status: 'available',
      },
      verifiedAt: '2025-02-15',
    },
    models: [
      {
        id: 'gen-3-alpha',
        name: 'Gen-3 Alpha',
        version: 'v3.0',
        status: 'active',
        capabilities: ['Photorealistic Human Kinetics', 'Complex Fluid Dynamics', 'Keyframed Camera Motion'],
        contextWindow: '4K upscaled, 10s base',
        modalities: ['Text', 'Image', 'Video'],
        reasoning: 'Advanced',
        speed: 82,
        quality: 95,
        bestFor: 'High-end cinema b-roll and stylized VFX sequences',
        releasedAt: '2024-06-17',
      },
      {
        id: 'act-one',
        name: 'Act-One Performance Capture',
        version: 'v1.0',
        status: 'active',
        capabilities: ['Facial Tracking', 'Micro-expression transfer', 'Voice emotion synchronization'],
        contextWindow: 'Continuous video driving input',
        modalities: ['Video', 'Audio'],
        reasoning: 'Frontier',
        speed: 89,
        quality: 97,
        bestFor: 'Transforming phone camera selfie acting into photorealistic animated characters',
        releasedAt: '2024-10-25',
      },
    ],
    features: [
      { id: 'f1', name: 'Act-One Performance Capture', supported: true, status: 'available', description: 'Transfers human face acting directly onto generated 3D characters', category: 'Animation' },
      { id: 'f2', name: 'Multi-motion Brush', supported: true, status: 'available', description: 'Assigns 5 separate velocity and directional vectors to image regions', category: 'Controls' },
      { id: 'f3', name: 'Camera Director Controls', supported: true, status: 'available', description: 'Roll, pitch, yaw, zoom speed sliders', category: 'Controls' },
      { id: 'f4', name: 'Lip Sync & Audio Dubbing', supported: true, status: 'available', description: 'Matches generated character lips to imported voiceover tracks', category: 'Audio' },
      { id: 'f5', name: 'Commercial Rights & Enterprise IP Shield', supported: true, status: 'available', description: 'Legal indemnification for agency campaigns', category: 'Legal' },
    ],
    integrations: {
      value: ['Adobe Premiere Pro (export)', 'After Effects', 'Runway API'],
      status: 'available',
    },
    performance: {
      latencyScore: 84,
      qualityScore: 94,
      throughputScore: 86,
      benchmarkRank: 2,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', source: 'Enterprise terms' },
      dataRetentionDays: { value: 60, status: 'available' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: false, status: 'unavailable' },
    },
    security: {
      soc2Certified: { value: true, status: 'available' },
      samlSso: { value: true, status: 'available' },
      auditLogs: { value: true, status: 'available' },
      roleBasedAccess: { value: true, status: 'available' },
    },
    api: {
      hasRestApi: { value: true, status: 'available' },
      hasSdk: { value: true, status: 'available' },
      rateLimits: '20 concurrent renders',
      latencyP95: '~30 seconds for 5s clip',
    },
    platforms: ['Web', 'iOS', 'API'],
    customization: {
      customInstructions: false,
      fineTuning: false,
      mcpSupport: false,
    },
    useCases: ['Commercial VFX', 'Character Animation', 'Music Video Production', 'Agency Advertising'],
    strengths: ['Act-One is the best character performance capture tool available', 'Precise camera and motion brush controls', 'Fast Turbo model'],
    limitations: ['Credit system can burn through budget rapidly when dialing in iterations'],
    alternatives: ['sora', 'pika-2', 'luma-dream-machine'],
    metadata: {
      lastChecked: '2025-02-18',
      verificationStatus: 'fully_verified',
      confidenceScore: 95,
    },
  },

  'midjourney-v6': {
    toolId: 'midjourney-v6',
    overview: {
      tagline: 'The world standard for artistic visual aesthetic, cinematic lighting, and photorealistic textures',
      primaryUseCase: 'Editorial photography, concept art, book covers, architectural visualization',
      targetAudience: 'Art directors, game concept artists, photographers, graphic designers',
      verifiedAt: '2025-02-16',
    },
    ratings: {
      overall: 4.8,
      performance: 95,
      easeOfUse: 84,
      support: 82,
      verifiedReviewsCount: 9120,
    },
    pricing: {
      currency: 'USD',
      billingPeriods: ['monthly', 'yearly'],
      pricingType: 'Paid',
      freePlan: {
        value: { exists: false, description: 'No active free trial', limits: 'Paid subscription required' },
        status: 'available',
        verifiedAt: '2025-02-16',
      },
      plans: [
        {
          id: 'mj-basic',
          name: 'Basic Plan',
          monthlyPrice: 10,
          yearlyPrice: 96,
          currency: 'USD',
          seats: '1',
          credits: '3.3 fast GPU hrs / mo (~200 gens)',
          includedModels: ['v6.1', 'Niji v6'],
          features: ['Standard image gallery', 'Commercial terms', 'General chat access'],
          limits: 'No relaxed generation',
        },
        {
          id: 'mj-standard',
          name: 'Standard Plan',
          monthlyPrice: 30,
          yearlyPrice: 288,
          currency: 'USD',
          seats: '1',
          credits: '15 fast GPU hrs + Unlimited Relaxed',
          includedModels: ['v6.1', 'Niji v6', 'v5.2'],
          features: ['Unlimited Relaxed GPU hours', 'Web creation interface', 'Style Tuner'],
          limits: 'Public generation by default',
        },
        {
          id: 'mj-pro',
          name: 'Pro Plan',
          monthlyPrice: 60,
          yearlyPrice: 576,
          currency: 'USD',
          seats: '1',
          credits: '30 fast GPU hrs + Stealth Mode',
          includedModels: ['v6.1', 'Niji v6'],
          features: ['Stealth generation (private unlisted images)', '12 concurrent fast jobs'],
          limits: 'Single seat',
        },
      ],
      apiPricing: {
        value: { available: false, details: 'No official public REST API' },
        status: 'unavailable',
        verifiedAt: '2025-02-10',
      },
      usagePricing: {
        value: { model: 'Fast GPU Hours', details: '$4 per extra fast GPU hour' },
        status: 'available',
      },
      verifiedAt: '2025-02-16',
    },
    models: [
      {
        id: 'mj-v6-1',
        name: 'Midjourney v6.1',
        version: 'v6.1',
        status: 'active',
        capabilities: ['Photorealistic skin texture', 'Accurate small text rendering', 'Complex lighting coherence'],
        contextWindow: '2048x2048 upscaled',
        modalities: ['Text', 'Image reference'],
        reasoning: 'Advanced',
        speed: 86,
        quality: 99,
        bestFor: 'Photorealistic human portraits and cinematic concept scenes',
        releasedAt: '2024-07-30',
      },
      {
        id: 'niji-v6',
        name: 'Niji v6',
        version: 'v6.0',
        status: 'active',
        capabilities: ['Anime aesthetic', 'Expressive 2D illustration', 'Japanese visual style tuning'],
        contextWindow: '2048x2048',
        modalities: ['Text', 'Image reference'],
        reasoning: 'Advanced',
        speed: 89,
        quality: 98,
        bestFor: 'Anime, manga, and stylized illustrative character concept art',
        releasedAt: '2024-02-01',
      },
    ],
    features: [
      { id: 'f1', name: 'Character Reference (--cref)', supported: true, status: 'available', description: 'Keeps same character face, hairstyle and clothes across generations', category: 'Consistency' },
      { id: 'f2', name: 'Style Reference (--sref)', supported: true, status: 'available', description: 'Transfers mood, color grading, and artistic stroke style', category: 'Styling' },
      { id: 'f3', name: 'Vary (Region) Inpainting', supported: true, status: 'available', description: 'Brush tool to selectively re-generate parts of an image', category: 'Editing' },
      { id: 'f4', name: 'Web Creation Interface', supported: true, status: 'available', description: 'Direct browser generation with slider controls', category: 'Interface' },
      { id: 'f5', name: 'Stealth Mode (Private Images)', supported: true, status: 'available', description: 'Prevents generated imagery from appearing in community feeds', category: 'Privacy' },
    ],
    integrations: {
      value: ['Discord', 'Midjourney Web App'],
      status: 'available',
    },
    performance: {
      latencyScore: 88,
      qualityScore: 99,
      throughputScore: 92,
      benchmarkRank: 1,
    },
    privacy: {
      trainsOnUserData: { value: false, status: 'available', source: 'Pro plan stealth agreement' },
      dataRetentionDays: { value: 365, status: 'available' },
      gdprCompliant: { value: true, status: 'available' },
      hipaaAvailable: { value: false, status: 'unavailable' },
    },
    security: {
      soc2Certified: { value: false, status: 'unavailable' },
      samlSso: { value: false, status: 'unavailable' },
      auditLogs: { value: false, status: 'unavailable' },
      roleBasedAccess: { value: false, status: 'unavailable' },
    },
    api: {
      hasRestApi: { value: false, status: 'unavailable' },
      hasSdk: { value: false, status: 'unavailable' },
      rateLimits: '12 concurrent fast jobs on Pro',
      latencyP95: '~35 seconds per 4-quadrant batch',
    },
    platforms: ['Web', 'Discord'],
    customization: {
      customInstructions: false,
      fineTuning: false,
      mcpSupport: false,
    },
    useCases: ['Commercial Product Photography', 'Book & Album Art', 'Game Concept Art', 'Architectural Visualization'],
    strengths: ['Unrivaled editorial aesthetic quality and lighting', 'Character consistency via --cref is world-class', 'Huge creative community'],
    limitations: ['No official REST API for automated software developers', 'Requires paid tier (no free trial)'],
    alternatives: ['flux-1', 'ideogram', 'dall-e-3'],
    metadata: {
      lastChecked: '2025-02-18',
      verificationStatus: 'fully_verified',
      confidenceScore: 93,
    },
  },
};

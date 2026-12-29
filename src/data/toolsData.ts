export type ToolCategory =
  | 'coding'
  | 'image'
  | 'video'
  | 'audio'
  | 'writing'
  | 'productivity'
  | 'research'
  | 'threed'
  | 'data'
  | 'marketing';

export type PricingType = 'Free' | 'Freemium' | 'Paid' | 'Open Source';

export interface AITool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  subcategory: string;
  pricingType: PricingType;
  pricingDetails: string;
  rating: number;
  reviewsCount: number;
  websiteUrl: string;
  platforms: string[];
  keyFeatures: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  alternatives: string[];
  featured?: boolean;
  apiAvailable?: boolean;
  openSourceUrl?: string;
  badge?: string;
}

export interface CategoryMeta {
  id: ToolCategory;
  label: string;
  description: string;
  iconName: string;
  count?: number;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'coding', label: 'Code & Dev', description: 'AI code editors, agentic developers & pair programmers', iconName: 'Code' },
  { id: 'image', label: 'Image & Art', description: 'Photorealistic diffusion models, illustration & canvas tools', iconName: 'Image' },
  { id: 'video', label: 'Video & Motion', description: 'Cinematic generative video, lip-sync & avatar creation', iconName: 'Video' },
  { id: 'audio', label: 'Audio & Voice', description: 'Hyper-realistic voice cloning, music generation & speech-to-text', iconName: 'Headphones' },
  { id: 'writing', label: 'Text & Writing', description: 'State-of-the-art reasoning models, copywriters & editors', iconName: 'FileText' },
  { id: 'productivity', label: 'Productivity', description: 'Automated meeting notes, workspace memory & executive agents', iconName: 'Briefcase' },
  { id: 'research', label: 'Research & Search', description: 'Synthesized academic citations, deep reasoning & web discovery', iconName: 'Search' },
  { id: 'threed', label: '3D & Spatial', description: 'Text-to-3D mesh generation, UV texturing & spatial design', iconName: 'Box' },
  { id: 'data', label: 'Data & Analytics', description: 'Conversational Python analysis, spreadsheet formulas & dashboards', iconName: 'BarChart3' },
  { id: 'marketing', label: 'Marketing & SEO', description: 'Ad creative optimization, SERP auditing & automated social media', iconName: 'TrendingUp' },
];

export const AI_TOOLS: AITool[] = [
  // --- CODING ---
  {
    id: 'cursor',
    name: 'Cursor',
    tagline: 'The AI-first code editor built for lightning software development',
    description: 'A dedicated fork of VS Code with deep codebase indexing, multi-file edits, intelligent terminal commands, and instant agentic bug fixing.',
    category: 'coding',
    subcategory: 'AI IDE & Code Editor',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (2,000 completions), Pro $20/mo for unlimited fast requests',
    rating: 4.9,
    reviewsCount: 3840,
    websiteUrl: 'https://www.cursor.com',
    platforms: ['Mac', 'Windows', 'Linux'],
    keyFeatures: [
      'Composer agent for cross-file modifications',
      'Full repository semantic context indexing',
      'Chat with codebase using @Files, @Docs, @Folders',
      'One-click multi-diff review and apply'
    ],
    pros: ['Drop-in VS Code extension and settings compatibility', 'Exceptional multi-file code generation', 'Native keyboard-driven UX'],
    cons: ['Requires standalone editor installation', 'Pro tier needed for heavy Claude 3.7 / GPT-4o usage'],
    bestFor: 'Full-stack engineers who want deeply contextual multi-file autonomous edits',
    alternatives: ['GitHub Copilot', 'Windsurf', 'Claude Code'],
    featured: true,
    apiAvailable: false,
    badge: 'Staff Pick'
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    tagline: 'Autonomous agentic coding directly inside your terminal',
    description: 'An agentic CLI tool by Anthropic that browses your local repo, executes tests, resolves git conflicts, and implements complete features without leaving your terminal.',
    category: 'coding',
    subcategory: 'Terminal Agent & CLI',
    pricingType: 'Paid',
    pricingDetails: 'Pay-as-you-go via Anthropic API token billing',
    rating: 4.8,
    reviewsCount: 1290,
    websiteUrl: 'https://anthropic.com/claude-code',
    platforms: ['Mac', 'Linux', 'Windows (WSL)', 'CLI'],
    keyFeatures: [
      'Executes bash commands, tests, and linters natively',
      'Autonomous loop fixing build errors until green',
      'Direct git branch, commit, and PR creation',
      'Powered by Claude 3.7 Sonnet hybrid reasoning'
    ],
    pros: ['Zero GUI overhead for terminal power users', 'Deep understanding of large complex repositories', 'Honest error admission'],
    cons: ['API token consumption can add up rapidly', 'Requires terminal comfort'],
    bestFor: 'Senior developers and DevOps architects who live in the CLI and want autonomous PR preparation',
    alternatives: ['Cursor', 'Aider', 'Devin'],
    featured: true,
    apiAvailable: true,
    badge: 'Trending'
  },
  {
    id: 'v0-vercel',
    name: 'v0 by Vercel',
    tagline: 'Generative UI system converting natural language into production React & Tailwind',
    description: 'Prompt-based frontend engineering environment that produces copy-paste ready React components styled with Tailwind CSS and Radix UI primitives.',
    category: 'coding',
    subcategory: 'Generative UI',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (200 credits/mo), Premium $20/mo',
    rating: 4.7,
    reviewsCount: 2950,
    websiteUrl: 'https://v0.dev',
    platforms: ['Web'],
    keyFeatures: [
      'Production-ready React, Tailwind, and Lucide icons output',
      'Interactive component sandboxing and visual preview',
      'Direct CLI command `npx shadcn@latest add ...` export',
      'Iteration and selective area modification via chat'
    ],
    pros: ['Flawless Tailwind & modern component code hygiene', 'Saves hours of boilerplate UI scaffolding', 'Great mobile responsive previews'],
    cons: ['Focused on frontend UI rather than full-stack backend logic', 'Credit consumption on iterative prompt tweaking'],
    bestFor: 'Product designers and frontend developers scaffolding polished web interfaces',
    alternatives: ['Bolt.new', 'Lovable', 'Replit Agent'],
    featured: true,
    apiAvailable: false,
    badge: 'Most Popular'
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    tagline: 'In-browser full-stack development container driven by AI',
    description: 'StackBlitz-powered in-browser development environment that spins up complete Node.js, Next.js, and Vite web applications from prompt to deployed URL.',
    category: 'coding',
    subcategory: 'Full-Stack Agent',
    pricingType: 'Freemium',
    pricingDetails: 'Free daily tokens, Pro $20/mo for higher compute and private apps',
    rating: 4.8,
    reviewsCount: 1850,
    websiteUrl: 'https://bolt.new',
    platforms: ['Web'],
    keyFeatures: [
      'WebContainers running Node runtime inside client browser',
      'Instant deployment to Netlify or Vercel',
      'Supports full npm package ecosystem',
      'Real-time console logging and live error debugging'
    ],
    pros: ['Zero local installation required', 'True full-stack with API routes and databases', 'Fast rapid prototyping'],
    cons: ['Browser memory constraints on very large projects', 'Daily token limits on free tier'],
    bestFor: 'Founders and hackathon builders wanting an instant full-stack MVP in minutes',
    alternatives: ['v0 by Vercel', 'Replit Agent', 'Cursor'],
    featured: false,
    apiAvailable: false
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    tagline: 'The industry-standard AI pair programmer for every IDE',
    description: 'Deeply integrated code completion, multi-model chat (Claude 3.5, GPT-4o, Gemini), and pull request reviews across VS Code, JetBrains, and Xcode.',
    category: 'coding',
    subcategory: 'Code Autocomplete',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with 2,000 completions/mo, Individual $10/mo, Business $19/user/mo',
    rating: 4.6,
    reviewsCount: 15400,
    websiteUrl: 'https://github.com/features/copilot',
    platforms: ['VS Code Extension', 'JetBrains', 'Xcode', 'Web'],
    keyFeatures: [
      'Inline ghost text autocompletion with multi-line suggestions',
      'Copilot Chat with model picker (Claude 3.5, GPT-4o)',
      'Automated pull request summaries on GitHub',
      'Enterprise security compliance & IP indemnification'
    ],
    pros: ['Ultra-low latency completions', 'Universal IDE support', 'Free plan available for all developers'],
    cons: ['Less autonomous than Cursor Composer for large refactors', 'Occasional repetitive loops in suggestions'],
    bestFor: 'Everyday developers looking for dependable real-time autocomplete across any IDE',
    alternatives: ['Cursor', 'Supermaven', 'Tabnine'],
    featured: false,
    apiAvailable: true
  },

  // --- IMAGE & ART ---
  {
    id: 'flux-1-pro',
    name: 'FLUX.1 Pro',
    tagline: 'State-of-the-art open-weights image foundation model by Black Forest Labs',
    description: 'Top-tier image generation model renowned for impeccable typography rendering, complex compositional adherence, and realistic human anatomy.',
    category: 'image',
    subcategory: 'Diffusion Foundation Model',
    pricingType: 'Freemium',
    pricingDetails: 'Open-weights (Schnell/Dev) free for local/research, Pro API ~$0.05/img',
    rating: 4.9,
    reviewsCount: 4120,
    websiteUrl: 'https://blackforestlabs.ai',
    platforms: ['Web', 'API', 'ComfyUI / Local'],
    keyFeatures: [
      'Flawless textual rendering inside graphic images',
      '12B parameter hybrid transformer-diffusion architecture',
      'Exceptional prompt adherence without negative prompts',
      'Available across Fal.ai, Replicate, and local ComfyUI'
    ],
    pros: ['Highest benchmark photorealism and typographic quality', 'Available for self-hosting (Dev/Schnell)', 'High fidelity fingers and hands'],
    cons: ['Heavy hardware requirements for 24GB VRAM local inference', 'Commercial license fees for Pro tier'],
    bestFor: 'Graphic designers, ad agencies, and AI researchers demanding benchmark visual quality',
    alternatives: ['Midjourney v6', 'Stable Diffusion 3.5', 'Ideogram 2.0'],
    featured: true,
    apiAvailable: true,
    openSourceUrl: 'https://github.com/black-forest-labs/flux',
    badge: 'Benchmark Leader'
  },
  {
    id: 'midjourney-v6',
    name: 'Midjourney v6',
    tagline: 'The premier artistic image generator with distinctive aesthetic cohesion',
    description: 'Celebrated generative art platform known for photographic cinematography, stylistic nuance, textural richness, and cohesive color palettes.',
    category: 'image',
    subcategory: 'Generative Art',
    pricingType: 'Paid',
    pricingDetails: 'Basic $10/mo, Standard $30/mo, Pro $60/mo (Web and Discord access)',
    rating: 4.8,
    reviewsCount: 18900,
    websiteUrl: 'https://www.midjourney.com',
    platforms: ['Web', 'Discord'],
    keyFeatures: [
      'Web-based canvas with in-painting and pan/zoom',
      'Style References (--sref) and Character Consistency (--cref)',
      'Subtle nuance adjustments (--raw, stylize parameters)',
      'High-resolution upscalers and variations'
    ],
    pros: ['Unrivaled default artistic aesthetic and cinematic lighting', 'Intuitive web interface now open to all', 'Strong community inspiration feed'],
    cons: ['No permanent free tier', 'No official public developer API'],
    bestFor: 'Concept artists, creative directors, and digital painters seeking magazine-grade imagery',
    alternatives: ['FLUX.1 Pro', 'Ideogram 2.0', 'DALL-E 3'],
    featured: true,
    apiAvailable: false,
    badge: 'Most Popular'
  },
  {
    id: 'ideogram-2',
    name: 'Ideogram 2.0',
    tagline: 'Unmatched typography and graphic design image generation',
    description: 'An AI image generation powerhouse purpose-built for lettering, brand logos, t-shirt graphics, typography posters, and realistic signage.',
    category: 'image',
    subcategory: 'Graphic Design & Typography',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (10 credits/day), Basic $8/mo, Plus $20/mo',
    rating: 4.8,
    reviewsCount: 3100,
    websiteUrl: 'https://ideogram.ai',
    platforms: ['Web', 'iOS', 'API'],
    keyFeatures: [
      'Multi-font typography accuracy inside complex scenes',
      'Graphic design styles (Minimal, Typography, Illustration, 3D)',
      'Color palette conditioning and hex code locking',
      'Developer API with fast inference speeds'
    ],
    pros: ['Best-in-class text spelling in images', 'Ideal for merch, branding, and posters', 'Generous free daily tier'],
    cons: ['Less painterly/abstract than Midjourney', 'Fewer fine-tuned community checkpoints'],
    bestFor: 'Marketers, merchandise creators, and branding designers needing accurate text in visuals',
    alternatives: ['FLUX.1 Pro', 'Midjourney v6', 'Canva Magic Studio'],
    featured: false,
    apiAvailable: true
  },
  {
    id: 'krea-ai',
    name: 'Krea AI',
    tagline: 'Real-time generative canvas with instant upscale and video morphing',
    description: 'Real-time AI creative suite offering sub-100ms generative brush painting, photorealistic upscaling, and generative pattern video synthesis.',
    category: 'image',
    subcategory: 'Real-Time Canvas & Upscaling',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with basic generation, Pro $30/mo for commercial real-time use',
    rating: 4.7,
    reviewsCount: 1640,
    websiteUrl: 'https://www.krea.ai',
    platforms: ['Web', 'Mac App'],
    keyFeatures: [
      'Real-time canvas updating as you brush or position shapes',
      'Enhance & Upscale engine with hallucinated fine textures',
      'Video generator with keyframe interpolation',
      'Camera and screen-capture live AI restyling'
    ],
    pros: ['Instant sub-second feedback loop', 'Industry-favorite upscaler for sharpening blurry renders', 'Fun, intuitive creative flow'],
    cons: ['Advanced upscale takes credits', 'Requires fast internet connection for real-time mode'],
    bestFor: 'Concept designers, digital illustrators, and 3D artists needing rapid iterative sketches and upscaling',
    alternatives: ['Magnific AI', 'Midjourney v6', 'Leonardo.ai'],
    featured: false,
    apiAvailable: false
  },

  // --- VIDEO & MOTION ---
  {
    id: 'runway-gen3',
    name: 'Runway Gen-3 Alpha',
    tagline: 'Hollywood-grade generative video with granular camera and motion control',
    description: 'Next-generation video synthesis model producing ultra-photorealistic human motion, complex physical dynamics, and cinematic camera trajectories.',
    category: 'video',
    subcategory: 'Generative Video',
    pricingType: 'Freemium',
    pricingDetails: 'Free 125 one-time credits, Standard $15/mo, Pro $35/mo, Unlimited $95/mo',
    rating: 4.8,
    reviewsCount: 5200,
    websiteUrl: 'https://runwayml.com',
    platforms: ['Web', 'iOS', 'API'],
    keyFeatures: [
      'Cinematic text-to-video and image-to-video generation',
      'Advanced Director Mode (Pan, Tilt, Zoom, Roll, Rack Focus)',
      'Motion Brush for animating selective pixel areas',
      'Keyframe control for beginning and ending frame interpolation'
    ],
    pros: ['Hollywood studio adoption & production fidelity', 'Precise camera directional controls', 'Fast 10-second generation clips'],
    cons: ['Credit-intensive on high-res renders', 'Occasional anatomical deformation during rapid turns'],
    bestFor: 'Filmmakers, VFX artists, and agency video directors crafting cinematic cutscenes',
    alternatives: ['Kling AI', 'Luma Dream Machine', 'Pika 2.0'],
    featured: true,
    apiAvailable: true,
    badge: 'Industry Standard'
  },
  {
    id: 'kling-ai',
    name: 'Kling AI',
    tagline: 'High-motion physical simulation and 2-minute video synthesis',
    description: 'Leading video generation platform capable of rendering realistic physical interactions, fluid dynamics, continuous 1080p clips, and extended scene continuity.',
    category: 'video',
    subcategory: 'Generative Video',
    pricingType: 'Freemium',
    pricingDetails: 'Daily free credits (66 pts), Standard $10/mo, Pro $37/mo',
    rating: 4.8,
    reviewsCount: 3400,
    websiteUrl: 'https://klingai.com',
    platforms: ['Web', 'API'],
    keyFeatures: [
      'High-motion physical realism (eating food, liquid pouring)',
      'Up to 1080p video outputs with smooth 30fps motion',
      'Video extension feature chaining clips up to 2-3 minutes',
      'Camera movement presets and prompt weighting'
    ],
    pros: ['Superb handling of complex physical actions', 'Generous daily login credits', 'High motion consistency without warping'],
    cons: ['High-demand server queues during peak hours', 'Occasional UI language localization quirks'],
    bestFor: 'Content creators, animators, and commercial agencies requiring complex real-world physics',
    alternatives: ['Runway Gen-3 Alpha', 'Luma Dream Machine', 'Minimax Hailuo'],
    featured: true,
    apiAvailable: true,
    badge: 'Trending'
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    tagline: 'AI video avatars and effortless multilingual voice dubbing',
    description: 'Enterprise AI video platform for generating realistic talking head avatars from text scripts and translating existing videos into 40+ languages with synchronized lip movements.',
    category: 'video',
    subcategory: 'AI Avatars & Localization',
    pricingType: 'Freemium',
    pricingDetails: 'Free 1 credit trial, Creator $29/mo, Team $89/mo',
    rating: 4.7,
    reviewsCount: 4600,
    websiteUrl: 'https://www.heygen.com',
    platforms: ['Web', 'API'],
    keyFeatures: [
      'Studio-quality photo & video custom avatar cloning',
      'Automated lip-sync translation across 40+ languages',
      'Screen recorder integration for slide presentations',
      'Interactive Streaming Avatar API for real-time chatbots'
    ],
    pros: ['Near-perfect lip-synchronization', 'Saves tens of thousands in localization studio dubbing', 'Very quick production turnaround'],
    cons: ['Avatars can still feel slightly uncanny during subtle micro-expressions', 'Strict compliance verification on custom clones'],
    bestFor: 'Corporate L&D trainers, marketing teams, and international video creators',
    alternatives: ['Synthesia', 'D-ID', 'Colossyan'],
    featured: false,
    apiAvailable: true
  },

  // --- AUDIO & MUSIC ---
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    tagline: 'Hyper-realistic voice cloning, text-to-speech, and sound effects',
    description: 'Gold-standard AI voice platform offering emotive speech synthesis, instant 1-minute voice cloning, sound effect generation, and conversational low-latency agents.',
    category: 'audio',
    subcategory: 'Voice Synthesis & Cloning',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (10,000 characters/mo), Starter $5/mo, Creator $22/mo',
    rating: 4.9,
    reviewsCount: 8900,
    websiteUrl: 'https://elevenlabs.io',
    platforms: ['Web', 'API', 'iOS', 'Android'],
    keyFeatures: [
      'Emotive voice inflection with style and stability sliders',
      'Instant and professional voice cloning with tone matching',
      'Audio Native website narrator widget',
      'Conversational AI Agent platform with WebSockets (<300ms latency)'
    ],
    pros: ['Industry benchmark vocal realism, breathing, and pacing', 'Massive voice library across 32 languages', 'Outstanding developer API'],
    cons: ['Character limit tier escalates on long audiobooks', 'Strict moderation filters on voice cloning'],
    bestFor: 'Podcasters, game developers, audiobook publishers, and conversational agent builders',
    alternatives: ['Cartesia', 'PlayHT', 'Murf AI'],
    featured: true,
    apiAvailable: true,
    badge: 'Category Leader'
  },
  {
    id: 'suno',
    name: 'Suno v3.5',
    tagline: 'Generate complete, broadcast-quality songs with vocals and instrumentation',
    description: 'Breakthrough generative music model that composes full 4-minute songs in any genre, complete with melodic harmonies, instrumental arrangement, and vocal performance.',
    category: 'audio',
    subcategory: 'Generative Music',
    pricingType: 'Freemium',
    pricingDetails: 'Free 50 credits daily (5 songs), Pro $10/mo (500 songs), Premier $30/mo',
    rating: 4.8,
    reviewsCount: 9400,
    websiteUrl: 'https://suno.com',
    platforms: ['Web', 'iOS', 'Android'],
    keyFeatures: [
      'Full song generation up to 4 minutes from simple prompts',
      'Supports custom verse/chorus lyrics and bracket tags [Guitar Solo]',
      'Audio input upload to extend your own acoustic riffs',
      'Commercial copyright ownership on paid subscriptions'
    ],
    pros: ['Astounding genre versatility (from jazz to metal to synthwave)', 'Catchy earworm melodies and believable vocals', 'Easy mobile creation'],
    cons: ['Audio mastering can have subtle low-end compression artifacts', 'No direct multi-track STEM export on standard tier'],
    bestFor: 'Musicians, creators, game developers, and advertisers needing custom background music and viral jingles',
    alternatives: ['Udio', 'MusicFX', 'Riffusion'],
    featured: true,
    apiAvailable: false,
    badge: 'Viral Hit'
  },
  {
    id: 'descript',
    name: 'Descript',
    tagline: 'Edit audio and video as easily as editing a text doc',
    description: 'All-in-one podcast and video editing workstation featuring automatic transcription, Studio Sound background noise removal, filler word removal, and AI overdub.',
    category: 'audio',
    subcategory: 'Podcast & Video Audio Editor',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (1 hr/mo transcription), Hobbyist $19/mo, Creator $35/mo',
    rating: 4.7,
    reviewsCount: 6700,
    websiteUrl: 'https://www.descript.com',
    platforms: ['Mac', 'Windows', 'Web'],
    keyFeatures: [
      'Text-based audio/video editing (deleting text deletes the media)',
      '1-click removal of "um", "uh", repeated words and filler pauses',
      'Studio Sound neural voice cleaner making laptop mics sound professional',
      'AI Eye Contact corrector and AI Voice clone overdub'
    ],
    pros: ['Drastically cuts podcast post-production hours', 'Magic Studio Sound makes amateur mics sound studio-quality', 'Intuitive doc-style timeline'],
    cons: ['Desktop client can consume high RAM on 4K multi-cam projects', 'Transcription occasionally mishears specialized acronyms'],
    bestFor: 'Podcasters, video creators, and educators seeking frictionless speech editing',
    alternatives: ['Riverside.fm', 'Adobe Premiere Speech', 'CapCut'],
    featured: false,
    apiAvailable: false
  },

  // --- WRITING & REASONING ---
  {
    id: 'claude-3-7-sonnet',
    name: 'Claude 3.7 Sonnet',
    tagline: 'Hybrid reasoning foundation model with adjustable thinking tokens',
    description: 'Anthropic\'s flagship frontier model combining instant conversational fluidity with extended chain-of-thought reasoning for complex software architecture and STEM analysis.',
    category: 'writing',
    subcategory: 'Frontier LLM',
    pricingType: 'Freemium',
    pricingDetails: 'Free web access with rate limits, Pro $20/mo, Team $30/user/mo',
    rating: 4.9,
    reviewsCount: 14200,
    websiteUrl: 'https://claude.ai',
    platforms: ['Web', 'iOS', 'Android', 'API'],
    keyFeatures: [
      'Hybrid reasoning with user-controlled extended thinking budget',
      '200,000 token context window with high recall',
      'Artifacts window for live interactive React, HTML & SVG previews',
      'Projects workspace for uploading entire codebases and books'
    ],
    pros: ['Top benchmark in software engineering, nuanced writing, and tone', 'Artifacts system makes prototyping addictive', 'Significantly fewer hallucinations'],
    cons: ['Message limits hit during intensive extended reasoning sessions', 'Web search grounding still expanding'],
    bestFor: 'Software developers, researchers, enterprise executives, and high-stakes writers',
    alternatives: ['ChatGPT (GPT-4o)', 'DeepSeek R1', 'Gemini 2.5 Pro'],
    featured: true,
    apiAvailable: true,
    badge: 'Frontier Benchmark'
  },
  {
    id: 'chatgpt-gpt4o',
    name: 'ChatGPT (GPT-4o)',
    tagline: 'Omni-modal conversational intelligence with voice and vision',
    description: 'OpenAI\'s flagship omni-model handling real-time voice conversations, vision analysis, deep web browsing, Python code execution, and custom GPT workflows.',
    category: 'writing',
    subcategory: 'Conversational Omni-Model',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with standard limits, Plus $20/mo, Pro $200/mo (o1 unlimited)',
    rating: 4.8,
    reviewsCount: 45000,
    websiteUrl: 'https://chatgpt.com',
    platforms: ['Web', 'Mac', 'Windows', 'iOS', 'Android', 'API'],
    keyFeatures: [
      'Advanced Voice Mode with real-time vocal inflections and interruption',
      'Integrated Python code interpreter for data charting and math',
      'Custom GPT marketplace with 3 million specialized agents',
      'Memory feature retaining user preferences across chats'
    ],
    pros: ['Massive ecosystem and widest multi-platform availability', 'Advanced Voice Mode feels genuinely conversational', 'Superb all-rounder for general knowledge'],
    cons: ['Occasional sycophantic praise or generic phrasing in creative writing', 'Can struggle with deep deterministic code refactors compared to specialized IDEs'],
    bestFor: 'General knowledge seekers, busy professionals, students, and everyday productivity users',
    alternatives: ['Claude 3.7 Sonnet', 'Perplexity AI', 'Google Gemini'],
    featured: true,
    apiAvailable: true,
    badge: 'Global #1'
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    tagline: 'Grounded notebook assistant with viral Audio Overviews podcast generation',
    description: 'Google’s AI-powered notebook grounded exclusively in your uploaded source materials (PDFs, YouTube URLs, docs, slides), complete with dynamic 2-host audio podcast discussions.',
    category: 'writing',
    subcategory: 'Grounded Document Research',
    pricingType: 'Free',
    pricingDetails: '100% Free with Google Account',
    rating: 4.9,
    reviewsCount: 7800,
    websiteUrl: 'https://notebooklm.google.com',
    platforms: ['Web'],
    keyFeatures: [
      'Strict grounding to uploaded source documents with citations',
      'Audio Overview: Generates ultra-natural two-host audio podcast banter summarizing your docs',
      'Supports PDFs, Google Docs, Slides, web URLs, and YouTube links',
      'Study guide, timeline, briefing doc, and FAQ one-click synthesis'
    ],
    pros: ['Completely free with no hidden paywalls', 'Virtually zero hallucination because answers cite source line numbers', 'Audio Overviews sound indistinguishable from human podcasters'],
    cons: ['Cannot browse the broader live web without uploaded sources', 'No public developer API yet'],
    bestFor: 'Students, academic researchers, journalists, and doctors digesting dense 100-page papers',
    alternatives: ['Notion AI', 'Perplexity AI', 'Consensus'],
    featured: true,
    apiAvailable: false,
    badge: '100% Free'
  },

  // --- PRODUCTIVITY & WORKSPACE ---
  {
    id: 'perplexity-ai',
    name: 'Perplexity AI',
    tagline: 'The conversational answer engine replacing traditional search engines',
    description: 'AI-first search engine providing concise, direct answers backed by inline citations, multi-step web reasoning, and automated deep research synthesis reports.',
    category: 'productivity',
    subcategory: 'AI Search & Answer Engine',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with unlimited Quick Search, Pro $20/mo for 300+ Pro queries/day',
    rating: 4.9,
    reviewsCount: 16800,
    websiteUrl: 'https://www.perplexity.ai',
    platforms: ['Web', 'iOS', 'Android', 'Mac', 'Chrome Extension'],
    keyFeatures: [
      'Pro Search executing multi-step search queries with clarifying questions',
      'Inline numbered citations linking to primary sources',
      'Deep Research agent outputting comprehensive 10-page analytical dossiers',
      'Model toggle between Claude 3.7, GPT-4o, and Sonar'
    ],
    pros: ['Cuts through SEO spam to deliver clear, cited answers', 'Deep Research feature saves days of manual competitive analysis', 'Clean, ad-free scannable UX'],
    cons: ['Pro query limits can exhaust during intense research marathons', 'Occasionally sources secondary aggregate blogs instead of primary sources'],
    bestFor: 'Knowledge workers, investors, tech enthusiasts, and researchers who want cited truth fast',
    alternatives: ['ChatGPT Search', 'Genspark', 'Google Gemini'],
    featured: true,
    apiAvailable: true,
    badge: 'Search Disrupter'
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    tagline: 'Connected workspace intelligence indexing all your company knowledge',
    description: 'Context-aware AI embedded into Notion docs, projects, and databases that answers queries across your company wiki, drafts PRDs, and auto-fills database properties.',
    category: 'productivity',
    subcategory: 'Enterprise Knowledge & Workspace',
    pricingType: 'Paid',
    pricingDetails: '$10/member/month add-on to Notion plans',
    rating: 4.6,
    reviewsCount: 8400,
    websiteUrl: 'https://www.notion.so/product/ai',
    platforms: ['Web', 'Mac', 'Windows', 'iOS', 'Android'],
    keyFeatures: [
      'Q&A searching across company Slack, Google Drive, and Notion pages',
      'AI Autofill: Automatically populates database summary, sentiment, or action item columns',
      'Writer assistant inside any block (summarize, tone shift, translate)',
      'Meeting action item extraction directly from meeting notes'
    ],
    pros: ['Seamlessly native to existing Notion workflows', 'Connected Q&A solves "where did someone post that doc?"', 'Database autofill is a massive timesaver'],
    cons: ['Requires an active Notion workspace subscription', 'Context queries can take several seconds across massive databases'],
    bestFor: 'Startups, product managers, and remote engineering teams living in Notion',
    alternatives: ['Mem.ai', 'Granola', 'Slite'],
    featured: false,
    apiAvailable: false
  },
  {
    id: 'granola',
    name: 'Granola',
    tagline: 'The AI notepad for people in back-to-back meetings',
    description: 'A minimalist Mac notepad that transcribes your calls without clumsy meeting bots joining the call, combining your handwritten bullet points with AI precision.',
    category: 'productivity',
    subcategory: 'Meeting Intelligence',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier (up to 25 meetings), Pro $18/mo',
    rating: 4.9,
    reviewsCount: 1420,
    websiteUrl: 'https://www.granola.so',
    platforms: ['Mac', 'Web'],
    keyFeatures: [
      'No awkward bot joining your Zoom, Google Meet, or Slack Huddle',
      'Enhances your own casual shorthand notes with exact quotes from the call',
      'Customizable templates for User Interviews, 1-on-1s, and Sales Demos',
      'Shareable meeting debriefs with interactive audio playback'
    ],
    pros: ['Zero awkward bot presence on customer calls', 'Blends human intent with AI transcription', 'Delightful, minimalist Mac-native interface'],
    cons: ['Mac desktop only for real-time capture', 'Windows version in waitlist'],
    bestFor: 'Founders, product designers, venture capitalists, and sales leads in back-to-back calls',
    alternatives: ['Otter.ai', 'Fireflies.ai', 'Fathom'],
    featured: false,
    apiAvailable: false,
    badge: 'Designer Favorite'
  },

  // --- RESEARCH & SEARCH ---
  {
    id: 'consensus',
    name: 'Consensus',
    tagline: 'Search 200M+ peer-reviewed scientific papers for evidence-based answers',
    description: 'An AI-powered academic search engine that extracts findings and consensus meters directly from peer-reviewed research papers without hallucination.',
    category: 'research',
    subcategory: 'Scientific Search',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with unlimited searches, Premium $11.99/mo',
    rating: 4.8,
    reviewsCount: 3200,
    websiteUrl: 'https://consensus.app',
    platforms: ['Web'],
    keyFeatures: [
      'Consensus Meter showing scientific agreement percentage (e.g. 88% Yes)',
      'Synthesized summaries of top 10 relevant clinical/academic papers',
      'Filters for study design (RCT, Meta-analysis, Sample size, Citation count)',
      'Direct BibTeX and Zotero citation exports'
    ],
    pros: ['Grounded solely in verified peer-reviewed publications', 'Consensus meter instantly reveals scientific controversies', 'Great for health and evidence claims'],
    cons: ['Paywalled full text papers still require institutional credentials', 'Niche non-scientific business questions not covered'],
    bestFor: 'Biomedical researchers, healthcare clinicians, science communicators, and graduate students',
    alternatives: ['Elicit', 'Scite.ai', 'Semantic Scholar'],
    featured: true,
    apiAvailable: false,
    badge: 'Science Verified'
  },
  {
    id: 'elicit',
    name: 'Elicit',
    tagline: 'The AI research assistant for automating systematic literature reviews',
    description: 'Automates literature synthesis by extracting sample sizes, methodologies, outcomes, and statistical effect sizes into structured comparison spreadsheets.',
    category: 'research',
    subcategory: 'Systematic Literature Review',
    pricingType: 'Freemium',
    pricingDetails: 'Free 5,000 credits, Plus $12/mo, Enterprise tiers',
    rating: 4.7,
    reviewsCount: 2100,
    websiteUrl: 'https://elicit.com',
    platforms: ['Web'],
    keyFeatures: [
      'Structured extraction table comparing 100+ papers side-by-side',
      'Custom column extraction (e.g. "What dosage was administered?")',
      'Semantic search across 125M research papers',
      'Synthesizes top findings across multiple disciplines'
    ],
    pros: ['Turns 40 hours of manual paper screening into 1 hour', 'Custom structured data extraction columns', 'High trust and transparent sources'],
    cons: ['Credit-based consumption on complex paper extractions', 'Dense academic UI tailored for researchers'],
    bestFor: 'PhD candidates, policy researchers, and clinical trial analysts writing review papers',
    alternatives: ['Consensus', 'Litmaps', 'Scopus AI'],
    featured: false,
    apiAvailable: false
  },

  // --- 3D & SPATIAL ---
  {
    id: 'meshy',
    name: 'Meshy',
    tagline: 'Text-to-3D and image-to-3D asset generation in minutes',
    description: 'Next-gen 3D generative AI generating clean textured 3D meshes (OBJ, FBX, GLB, USDZ) from single text prompts or 2D concept sketches.',
    category: 'threed',
    subcategory: 'Generative 3D Mesh',
    pricingType: 'Freemium',
    pricingDetails: 'Free 200 credits/mo, Pro $20/mo (1,000 credits), Max $60/mo',
    rating: 4.7,
    reviewsCount: 1980,
    websiteUrl: 'https://www.meshy.ai',
    platforms: ['Web', 'API', 'Blender / Unity Plugin'],
    keyFeatures: [
      'Text-to-3D and Image-to-3D conversion in under 2 minutes',
      'PBR texture maps (Albedo, Normal, Roughness, Metallic)',
      'Quad-mesh retopology for game-ready wireframes',
      'Rigging and basic animation presets'
    ],
    pros: ['Outputs genuine game-ready topology and PBR texture channels', 'Fast turnaround for rapid game asset blocking', 'Direct Unity and Blender plugins'],
    cons: ['Complex organic faces require manual cleanup in Blender', 'Credits burn quickly on high-poly generation'],
    bestFor: 'Indie game developers, 3D printing hobbyists, and spatial computing creators',
    alternatives: ['Tripo3D', 'Spline AI', 'Luma Genie'],
    featured: true,
    apiAvailable: true,
    badge: 'Game Ready'
  },
  {
    id: 'spline-ai',
    name: 'Spline AI',
    tagline: 'Generate 3D objects, animations, and interactive web experiences with text',
    description: 'Collaborative 3D web design tool with generative AI capabilities to create 3D scenes, physics interactions, materials, and embeddable WebGL interactive graphics.',
    category: 'threed',
    subcategory: 'Interactive 3D Web Canvas',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with basic exports, Super $12/mo for unlimited generation & team features',
    rating: 4.8,
    reviewsCount: 3700,
    websiteUrl: 'https://spline.design/ai',
    platforms: ['Web', 'Mac', 'Windows', 'iOS'],
    keyFeatures: [
      'Prompt-driven 3D scene creation and lighting setup',
      'Generate procedural textures, glass shaders, and physics animations',
      'Embed interactive WebGL directly into React, Webflow, or Framer',
      'Real-time multi-user collaborative canvas'
    ],
    pros: ['The Figma of 3D: runs in any web browser without heavy GPUs', 'Interactive code export for React/Next.js developers', 'Delightful physics interactions'],
    cons: ['Not meant for AAA hyper-realistic 100M polygon film assets', 'Mobile app is viewer-focused'],
    bestFor: 'Web designers, product developers, and frontend engineers adding interactive 3D to landing pages',
    alternatives: ['Meshy', 'Three.js Studio', 'Womp 3D'],
    featured: false,
    apiAvailable: false
  },

  // --- DATA & ANALYTICS ---
  {
    id: 'julius-ai',
    name: 'Julius AI',
    tagline: 'Your personal AI data analyst running Python code in real-time',
    description: 'Conversational computational AI that analyzes CSVs, Excel spreadsheets, and SQL databases, generates interactive charts, and executes statistical regression models.',
    category: 'data',
    subcategory: 'Conversational Data Science',
    pricingType: 'Freemium',
    pricingDetails: 'Free 15 messages/mo, Basic $20/mo (250 msgs), Pro $45/mo (unlimited)',
    rating: 4.8,
    reviewsCount: 2600,
    websiteUrl: 'https://julius.ai',
    platforms: ['Web', 'iOS', 'Android'],
    keyFeatures: [
      'Executes Python in a secure cloud sandbox and displays live charts',
      'Uploads Excel, CSV, Google Sheets, PDF tables, and Postgres connections',
      'Exports publication-grade Plotly, Seaborn, and Matplotlib visualizations',
      'Performs ANOVA, multivariate regressions, and forecasting models'
    ],
    pros: ['Inspectable Python code behind every generated chart', 'Handles messy spreadsheets with missing columns cleanly', 'Far more capable than standard ChatGPT for large files'],
    cons: ['Very large multi-gigabyte datasets require enterprise connections', 'Free tier message allowance is restrictive for heavy analysts'],
    bestFor: 'Finance analysts, business intelligence operators, growth marketers, and scientific researchers',
    alternatives: ['Rows AI', 'Polymer', 'Advanced Data Analysis'],
    featured: true,
    apiAvailable: false,
    badge: 'Data Analyst'
  },
  {
    id: 'rows-ai',
    name: 'Rows AI',
    tagline: 'The modern spreadsheet powered by built-in AI formulas and web enrichments',
    description: 'Next-generation spreadsheet that integrates AI analyst functions directly into table cells, automated web scraping, and company enrichments without writing code.',
    category: 'data',
    subcategory: 'AI Spreadsheets',
    pricingType: 'Freemium',
    pricingDetails: 'Free tier with 10,000 integration tasks, Plus $15/mo, Pro $29/mo',
    rating: 4.7,
    reviewsCount: 1800,
    websiteUrl: 'https://rows.com',
    platforms: ['Web'],
    keyFeatures: [
      'Cell formulas `=ASK_AI(prompt, data)` to classify, translate, and parse text',
      'One-click automated chart generation and executive summary cards',
      'Native integrations with Google Analytics, Stripe, HubSpot, and LinkedIn',
      'Share spreadsheets as interactive web applications'
    ],
    pros: ['Transforms traditional boring spreadsheets into smart apps', 'Built-in business integrations (no Zapier needed)', 'Extremely clean modern layout'],
    cons: ['Takes a short learning curve if used to legacy Excel shortcuts', 'Heavy calculations on 500k+ rows can be slower than raw SQL'],
    bestFor: 'Sales operations, marketing teams, and startup founders managing leads and metrics',
    alternatives: ['Julius AI', 'Equals', 'Airtable AI'],
    featured: false,
    apiAvailable: true
  },

  // --- MARKETING & SEO ---
  {
    id: 'surfer-seo',
    name: 'Surfer SEO',
    tagline: 'AI content architecture reverse-engineering Google first-page rankings',
    description: 'Content intelligence platform that analyzes hundreds of on-page ranking factors to guide keyword density, semantic headings, and article structure for guaranteed SERP visibility.',
    category: 'marketing',
    subcategory: 'SEO & Content Optimization',
    pricingType: 'Paid',
    pricingDetails: 'Essential $89/mo, Scale $129/mo, Scale AI $219/mo',
    rating: 4.6,
    reviewsCount: 4200,
    websiteUrl: 'https://surferseo.com',
    platforms: ['Web', 'Google Docs Extension', 'WordPress Plugin'],
    keyFeatures: [
      'Real-time Content Score based on top-ranking competitor analysis',
      'Surfer AI: One-click researched and optimized full-length articles',
      'Internal Linking automated suggestions and site audits',
      'Plagiarism and AI detector checks built-in'
    ],
    pros: ['Actionable mathematical score to rank on search engines', 'Live feedback while typing inside Google Docs or WordPress', 'Excellent keyword clustering tools'],
    cons: ['Relatively expensive entry price point for solo bloggers', 'Can lead to robotic content if writers over-optimize scores without human editing'],
    bestFor: 'SEO agencies, affiliate marketers, and corporate content teams striving for #1 search rank',
    alternatives: ['Frase', 'Clearscope', 'Semrush AI'],
    featured: false,
    apiAvailable: true
  },
  {
    id: 'adcreative-ai',
    name: 'AdCreative.ai',
    tagline: 'Generate conversion-focused advertising banners and copy in seconds',
    description: 'Trained on high-converting advertising creatives across Meta and Google, producing hundreds of on-brand ad variations with predicted conversion scores.',
    category: 'marketing',
    subcategory: 'E-commerce & Paid Ad Generation',
    pricingType: 'Freemium',
    pricingDetails: 'Free 7-day trial with 10 credits, Startup $29/mo, Professional $189/mo',
    rating: 4.6,
    reviewsCount: 2900,
    websiteUrl: 'https://www.adcreative.ai',
    platforms: ['Web'],
    keyFeatures: [
      'AI Conversion Score predicting ROI before spending ad budget',
      'Generates social media ad packages in all aspect ratios (1:1, 9:16, 16:9)',
      'Automated background removal and e-commerce product placement',
      'Integrates directly with Facebook Ads and Google Ads'
    ],
    pros: ['Produces 100+ ad variations in 60 seconds', 'Saves hundreds of hours in Photoshop for e-commerce stores', 'Brand kit color and logo synchronization'],
    cons: ['Design layouts can feel repetitive across campaigns without custom prompts', 'Strict credit deduction policies'],
    bestFor: 'Direct-to-consumer e-commerce brands, dropshippers, and performance marketing media buyers',
    alternatives: ['Canva Magic Studio', 'Predis.ai', 'Creatopy'],
    featured: false,
    apiAvailable: true
  }
];

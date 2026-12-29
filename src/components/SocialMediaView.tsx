import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  Search,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
  Clock,
  Check,
  Send,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Flame,
  Globe,
} from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';
import { UserProfileData } from '../data/userProfileData';

interface EditorialArticle {
  id: string;
  category: string;
  brand: string;
  publishedTime: string;
  headline: string;
  description: string;
  imageUrl: string;
  entityType: 'tool' | 'company' | 'research';
  toolId?: string; // Links to existing ToolItem if available
  entityDetails?: {
    name: string;
    developer: string;
    category: string;
    description: string;
    rating?: number;
    startingPrice?: string;
    websiteUrl?: string;
    features?: string[];
    platforms?: string[];
    pricingPlans?: string[];
  };
  likesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  comments: {
    id: string;
    author: { name: string; handle: string; avatarUrl?: string; initials: string; color: string };
    content: string;
    createdAt: string;
  }[];
}

const INITIAL_NEWS_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-1',
    category: 'AI & Coding',
    brand: 'Cursor',
    publishedTime: '3 hours ago',
    headline: 'Cursor Introduces New AI Coding Capabilities with Multi-File Composer',
    description: 'The next-generation AI code editor enables developers to orchestrate complex refactors across 50+ files simultaneously with AST-aware context and zero broken imports.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    entityType: 'tool',
    toolId: 'cursor',
    entityDetails: {
      name: 'Cursor',
      developer: 'Anysphere',
      category: 'Coding',
      description: 'The AI-first code editor built to help developers write, understand, and refactor code at lightning speed.',
      rating: 4.9,
      startingPrice: '$20/mo',
      websiteUrl: 'https://cursor.com',
      features: ['Multi-file Composer edits', 'Smart tab completion', 'Codebase indexing via AST', 'Terminal integration'],
      platforms: ['macOS', 'Windows', 'Linux'],
      pricingPlans: ['Free tier available', 'Pro: $20/mo', 'Enterprise: Custom'],
    },
    likesCount: 342,
    isLiked: false,
    isSaved: false,
    comments: [
      {
        id: 'c1',
        author: { name: 'Marcus Vance', handle: '@marcus_builds', initials: 'MV', color: '#10B981' },
        content: 'The multi-file composer reduced our migration time from 3 days to 45 minutes. Incredible release.',
        createdAt: '2h ago',
      },
    ],
  },
  {
    id: 'art-2',
    category: 'Generative Video',
    brand: 'OpenAI',
    publishedTime: '5 hours ago',
    headline: 'OpenAI Launches Sora Turbo with Advanced Cinematic Camera Direction',
    description: 'New video generation architecture delivers 4K temporal consistency, photorealistic lighting physics, and precise camera pan control for creative professionals.',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    entityType: 'tool',
    toolId: 'sora',
    entityDetails: {
      name: 'Sora',
      developer: 'OpenAI',
      category: 'Video',
      description: 'Text-to-video model capable of generating intricate scenes with multiple characters and specific motion types.',
      rating: 4.9,
      startingPrice: '$20/mo',
      websiteUrl: 'https://openai.com/sora',
      features: ['1080p 60fps generation', 'Video extension & looping', 'Image-to-video animation', 'Physics simulation'],
      platforms: ['Web'],
      pricingPlans: ['ChatGPT Plus / Pro bundle'],
    },
    likesCount: 512,
    isLiked: true,
    isSaved: true,
    comments: [
      {
        id: 'c2',
        author: { name: 'Sarah Chen', handle: '@schen_vfx', initials: 'SC', color: '#EC4899' },
        content: 'The asphalt reflection in rain scenes is the best I have seen from any generative video model.',
        createdAt: '4h ago',
      },
    ],
  },
  {
    id: 'art-3',
    category: 'LLM Reasoning',
    brand: 'Anthropic',
    publishedTime: '8 hours ago',
    headline: 'Anthropic Releases Claude 3.5 Sonnet with Computer Use and Artifacts',
    description: 'Breakthrough capabilities allow autonomous desktop navigation, interactive application building, and 200K token repository context analysis.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    entityType: 'tool',
    toolId: 'claude-3-5-sonnet',
    entityDetails: {
      name: 'Claude 3.5 Sonnet',
      developer: 'Anthropic',
      category: 'Writing',
      description: 'Industry-leading model for software engineering, complex reasoning, and professional prose.',
      rating: 4.9,
      startingPrice: '$20/mo',
      websiteUrl: 'https://claude.ai',
      features: ['Computer use desktop automation', 'Interactive Artifacts preview', '200K context window', 'Projects knowledge base'],
      platforms: ['Web', 'macOS', 'iOS', 'Android'],
      pricingPlans: ['Free tier', 'Pro: $20/mo', 'API pay-as-you-go'],
    },
    likesCount: 428,
    isLiked: false,
    isSaved: false,
    comments: [],
  },
  {
    id: 'art-4',
    category: 'Open Source AI',
    brand: 'DeepSeek',
    publishedTime: '12 hours ago',
    headline: 'DeepSeek-R1 Open Weights Reasoning Model Matches Proprietary Benchmarks',
    description: 'Providing transparent chain-of-thought distillation and competitive mathematical reasoning while running locally on consumer hardware.',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    entityType: 'research',
    entityDetails: {
      name: 'DeepSeek-R1',
      developer: 'DeepSeek AI',
      category: 'Research',
      description: 'Open-weights reasoning model trained via large-scale reinforcement learning for math and coding.',
      rating: 4.8,
      startingPrice: 'Open Source',
      websiteUrl: 'https://github.com/deepseek-ai/DeepSeek-R1',
      features: ['Open weights distribution', 'Distilled 32B and 70B models', 'Native chain-of-thought tracing'],
      platforms: ['Local (Ollama)', 'Cloud API'],
      pricingPlans: ['Free & Open Source'],
    },
    likesCount: 689,
    isLiked: false,
    isSaved: false,
    comments: [],
  },
  {
    id: 'art-5',
    category: 'Enterprise Intelligence',
    brand: 'Perplexity',
    publishedTime: '1 day ago',
    headline: 'Perplexity AI Announces Pro Spaces for Collaborative Domain Research',
    description: 'Empowering enterprise research teams to curate custom knowledge collections with verified citations and real-time web grounding.',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    entityType: 'company',
    entityDetails: {
      name: 'Perplexity AI',
      developer: 'Perplexity AI, Inc.',
      category: 'Research',
      description: 'Conversational answer engine that delivers accurate, grounded citations for complex queries.',
      rating: 4.8,
      startingPrice: '$20/mo',
      websiteUrl: 'https://perplexity.ai',
      features: ['Pro Spaces knowledge collections', 'Model switching (Claude 3.5 / GPT-4o)', 'File upload analysis'],
      platforms: ['Web', 'iOS', 'Android'],
      pricingPlans: ['Free tier', 'Pro: $20/mo'],
    },
    likesCount: 295,
    isLiked: false,
    isSaved: false,
    comments: [],
  },
];

interface SocialMediaViewProps {
  tools: ToolItem[];
  onSelectTool: (tool: ToolItem) => void;
  currentUser: UserProfileData;
  onToast: (msg: string) => void;
}

export const SocialMediaView: React.FC<SocialMediaViewProps> = ({
  tools,
  onSelectTool,
  currentUser,
  onToast,
}) => {
  const [newsTab, setNewsTab] = useState<'stories' | 'trending' | 'latest'>('stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState<EditorialArticle[]>(() => {
    try {
      const saved = localStorage.getItem('tf_editorial_articles');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_NEWS_ARTICLES;
  });

  // Carousel state
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Expanded View Details state map (articleId -> boolean)
  const [expandedDetailsMap, setExpandedDetailsMap] = useState<{ [id: string]: boolean }>({});

  // Comment input state map (articleId -> string)
  const [commentInputMap, setCommentInputMap] = useState<{ [id: string]: string }>({});
  const [activeCommentSectionId, setActiveCommentSectionId] = useState<string | null>(null);

  // Sync articles
  useEffect(() => {
    try {
      localStorage.setItem('tf_editorial_articles', JSON.stringify(articles));
    } catch {}
  }, [articles]);

  // Carousel auto-slide timer
  useEffect(() => {
    if (isCarouselPaused) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % Math.min(3, articles.length));
    }, 5000);
    return () => clearInterval(timer);
  }, [isCarouselPaused, articles.length]);

  // Handlers
  const handleToggleLike = (articleId: string) => {
    let nextLiked = false;
    setArticles((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          nextLiked = !art.isLiked;
          return {
            ...art,
            isLiked: nextLiked,
            likesCount: nextLiked ? art.likesCount + 1 : Math.max(0, art.likesCount - 1),
          };
        }
        return art;
      })
    );
    onToast(nextLiked ? 'Article liked!' : 'Unliked article');
  };

  const handleToggleBookmark = (articleId: string) => {
    let nextSaved = false;
    setArticles((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          nextSaved = !art.isSaved;
          return { ...art, isSaved: nextSaved };
        }
        return art;
      })
    );
    onToast(nextSaved ? 'Saved to private bookmarks!' : 'Removed from bookmarks');
  };

  const handleShare = (art: EditorialArticle) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/?tab=social&article=${art.id}`);
    }
    onToast('Article link copied to clipboard!');
  };

  const handleAddComment = (articleId: string) => {
    const text = (commentInputMap[articleId] || '').trim();
    if (!text) return;

    const newComment = {
      id: `c-${Date.now()}`,
      author: {
        name: currentUser.fullName || 'Alex Kim',
        handle: '@alexkim_ai',
        avatarUrl: currentUser.avatarUrl,
        initials: currentUser.initials || 'AK',
        color: '#12100E',
      },
      content: text,
      createdAt: 'Just now',
    };

    setArticles((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          return { ...art, comments: [...art.comments, newComment] };
        }
        return art;
      })
    );

    setCommentInputMap((prev) => ({ ...prev, [articleId]: '' }));
    onToast('Comment published');
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.headline.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.brand.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const carouselArticles = articles.slice(0, 3);
  const compactGridArticles = articles.slice(0, 4);
  const editorialPosts = articles; // full editorial posts

  return (
    <div className="min-h-screen bg-[#FEFCF8] dark:bg-[#0A0E17] text-[#12100E] dark:text-slate-100 transition-colors pb-32">
      <div className="mx-auto max-w-[880px] px-4 sm:px-5 lg:px-6 pt-6 space-y-8">
        
        {/* =========================================================
            UPPER SECTION: NEWS DISCOVERY & NAVIGATION TABS
            ========================================================= */}
        <div className="space-y-4">
          {/* Top Tabs & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#DDD6C9] dark:border-slate-800 pb-4">
            {/* Navigation Tabs (Zero-pill discipline, clean unboxed typography with active indicator) */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setNewsTab('stories')}
                className={`text-sm font-bold pb-1 transition cursor-pointer relative ${
                  newsTab === 'stories'
                    ? 'text-[#12100E] dark:text-white border-b-2 border-[#12100E] dark:border-indigo-500'
                    : 'text-[#8C8275] dark:text-slate-400 hover:text-[#12100E] dark:hover:text-white'
                }`}
              >
                Stories for You
              </button>
              <button
                type="button"
                onClick={() => setNewsTab('trending')}
                className={`text-sm font-bold pb-1 transition cursor-pointer relative ${
                  newsTab === 'trending'
                    ? 'text-[#12100E] dark:text-white border-b-2 border-[#12100E] dark:border-indigo-500'
                    : 'text-[#8C8275] dark:text-slate-400 hover:text-[#12100E] dark:hover:text-white'
                }`}
              >
                Trending
              </button>
              <button
                type="button"
                onClick={() => setNewsTab('latest')}
                className={`text-sm font-bold pb-1 transition cursor-pointer relative ${
                  newsTab === 'latest'
                    ? 'text-[#12100E] dark:text-white border-b-2 border-[#12100E] dark:border-indigo-500'
                    : 'text-[#8C8275] dark:text-slate-400 hover:text-[#12100E] dark:hover:text-white'
                }`}
              >
                Latest News
              </button>
            </div>

            {/* Technology Search & Separate AI Search Button */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8C8275]" />
                <input
                  type="text"
                  placeholder="Search technology & AI..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6F0] dark:bg-slate-900 border border-[#DDD6C9] dark:border-slate-800 pl-9 pr-3 py-2 text-xs sm:text-sm text-[#12100E] dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#12100E]/20"
                />
              </div>

              <button
                type="button"
                onClick={() => onToast('AI semantic search grounded on live technology feeds')}
                className="flex items-center gap-1.5 rounded-xl bg-[#12100E] dark:bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-black dark:hover:bg-indigo-500 transition cursor-pointer shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">AI Search</span>
              </button>
            </div>
          </div>

          {/* Featured News Carousel */}
          {carouselArticles.length > 0 && (
            <div
              className="relative overflow-hidden rounded-2xl border border-[#DDD6C9] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
              onMouseEnter={() => setIsCarouselPaused(true)}
              onMouseLeave={() => setIsCarouselPaused(false)}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[#665E55] dark:text-slate-400">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      {carouselArticles[carouselIndex].category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#12100E] dark:text-white">
                      {carouselArticles[carouselIndex].brand}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{carouselArticles[carouselIndex].publishedTime}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#12100E] dark:text-white leading-tight">
                    {carouselArticles[carouselIndex].headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#665E55] dark:text-slate-300 leading-relaxed line-clamp-2">
                    {carouselArticles[carouselIndex].description}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        const target = document.getElementById(`article-${carouselArticles[carouselIndex].id}`);
                        target?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {/* Navigation Dots */}
                    <div className="flex items-center gap-1.5">
                      {carouselArticles.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCarouselIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            carouselIndex === idx ? 'w-6 bg-[#12100E] dark:bg-indigo-500' : 'w-2 bg-[#DDD6C9] dark:bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 h-64 md:h-full relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={carouselArticles[carouselIndex].imageUrl}
                    alt={carouselArticles[carouselIndex].headline}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
                </div>
              </div>

              {/* Carousel Previous / Next Controls */}
              <button
                type="button"
                onClick={() => setCarouselIndex((prev) => (prev - 1 + carouselArticles.length) % carouselArticles.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 transition cursor-pointer backdrop-blur-xs"
                title="Previous article"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((prev) => (prev + 1) % carouselArticles.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 transition cursor-pointer backdrop-blur-xs"
                title="Next article"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-[#DDD6C9] dark:border-slate-800 my-8" />

        {/* =========================================================
            LOWER SECTION: PROFESSIONAL EDITORIAL NEWS POSTS
            ========================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#12100E] dark:text-white">Editorial & Technology Deep-Dives</h2>
              <p className="text-xs text-[#8C8275] dark:text-slate-400">
                Authoritative analysis, verified AI tool records, and industry developments
              </p>
            </div>
            <span className="text-xs font-medium text-[#8C8275] dark:text-slate-400">
              Showing {filteredArticles.length} articles
            </span>
          </div>

          {filteredArticles.map((art) => {
            const isExpanded = expandedDetailsMap[art.id] || false;
            const matchedTool = art.toolId ? tools.find((t) => t.id === art.toolId) : null;

            return (
              <article
                key={art.id}
                id={`article-${art.id}`}
                className="rounded-[18px] border border-[#DDD6C9] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4"
              >
                {/* A. Top Information Row (Category · Brand · Publication Age. NO author pics, usernames, follower counts, or bookmark in top row) */}
                <div className="flex items-center gap-2 text-xs font-semibold text-[#665E55] dark:text-slate-400">
                  <span className="text-indigo-600 dark:text-indigo-400">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#12100E] dark:text-white">{art.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.publishedTime}</span>
                </div>

                {/* B. Headline (Large, bold, dark-navy headline) */}
                <h3 className="text-[24px] font-bold text-[#12100E] dark:text-white tracking-tight leading-snug">
                  {art.headline}
                </h3>

                {/* C. Short Description (Concise description answering what happened / new / offers) */}
                <p className="text-[15px] text-[#665E55] dark:text-slate-300 leading-relaxed">
                  {art.description}
                </p>

                {/* D. Large Featured Image (Wide aspect ratio, rounded corners, high quality) */}
                <div className="overflow-hidden rounded-xl border border-[#DDD6C9] dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={art.imageUrl}
                    alt={art.headline}
                    className="w-full h-[210px] sm:h-[340px] aspect-[16/9] object-cover hover:scale-[1.01] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                {/* E. Dynamic Technology Discovery Card */}
                {art.entityDetails && (
                  <div className="rounded-xl border border-[#DDD6C9] dark:border-slate-800 bg-[#FAF6F0] dark:bg-slate-800/60 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {matchedTool ? (
                          <div
                            className="h-[42px] w-[42px] shrink-0 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-xs"
                            style={{ backgroundColor: matchedTool.color }}
                          >
                            {matchedTool.initials}
                          </div>
                        ) : (
                          <div className="h-[42px] w-[42px] shrink-0 rounded-xl bg-[#12100E] text-white flex items-center justify-center font-bold text-xs">
                            {art.entityDetails.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm sm:text-base text-[#12100E] dark:text-white">
                              {art.entityDetails.name}
                            </h4>
                            <span className="rounded-md bg-white dark:bg-slate-900 border border-[#DDD6C9] dark:border-slate-700 px-2 py-0.5 text-[10px] font-semibold text-[#665E55] dark:text-slate-300">
                              {art.entityDetails.category}
                            </span>
                          </div>
                          <p className="text-xs text-[#8C8275] dark:text-slate-400 mt-0.5">
                            by {art.entityDetails.developer}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        {art.entityDetails.rating && (
                          <div className="flex items-center gap-1 text-xs font-bold text-[#12100E] dark:text-white">
                            <span>{art.entityDetails.rating.toFixed(1)}</span>
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                          </div>
                        )}
                        {art.entityDetails.startingPrice && (
                          <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                            {art.entityDetails.startingPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#665E55] dark:text-slate-300 leading-normal">
                      {art.entityDetails.description}
                    </p>

                    {/* Expandable Details Section when View Details is clicked */}
                    {isExpanded && art.entityDetails && (
                      <div className="mt-4 border-t border-[#DDD6C9] dark:border-slate-700 pt-4 space-y-3 animate-in fade-in duration-200">
                        {art.entityDetails.features && art.entityDetails.features.length > 0 && (
                          <div>
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#8C8275] dark:text-slate-400 mb-1.5">
                              Main Features
                            </h5>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#665E55] dark:text-slate-300">
                              {art.entityDetails.features.map((feat, idx) => (
                                <li key={idx} className="flex items-center gap-1.5">
                                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {art.entityDetails.platforms && (
                          <div className="flex items-center gap-2 text-xs text-[#665E55] dark:text-slate-400 pt-1">
                            <span className="font-bold">Platforms:</span>
                            <span>{art.entityDetails.platforms.join(', ')}</span>
                          </div>
                        )}

                        {art.entityDetails.websiteUrl && (
                          <div className="pt-2 flex items-center gap-3">
                            <a
                              href={art.entityDetails.websiteUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                            >
                              <span>Official Website</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>

                            {matchedTool && (
                              <button
                                type="button"
                                onClick={() => onSelectTool(matchedTool)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#12100E] dark:bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-black dark:hover:bg-indigo-500 transition cursor-pointer"
                              >
                                <span>Open Full Tool Specs</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* F. View Details Button (Prominent blue, full-width button at bottom of discovery card. Text: "View Details". No arrow icon.) */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDetailsMap((prev) => ({
                          ...prev,
                          [art.id]: !prev[art.id],
                        }))
                      }
                      className="h-[42px] w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-sm font-bold text-white transition-all shadow-xs cursor-pointer flex items-center justify-center"
                    >
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </button>
                  </div>
                )}

                {/* SOCIAL INTERACTION BAR (Full-width, 3 equal sections: Like, Comment, Share) */}
                <div className="border-t border-[#DDD6C9] dark:border-slate-800 pt-4">
                  <div className="grid grid-cols-3 divide-x divide-[#DDD6C9] dark:divide-slate-800 text-center text-xs font-bold text-[#665E55] dark:text-slate-400">
                    {/* Like Action */}
                    <button
                      type="button"
                      onClick={() => handleToggleLike(art.id)}
                      className={`flex items-center justify-center gap-2 py-2 hover:bg-[#FAF6F0] dark:hover:bg-slate-800 transition cursor-pointer ${
                        art.isLiked ? 'text-rose-600 dark:text-rose-400' : ''
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${art.isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                      <span>{art.likesCount} Likes</span>
                    </button>

                    {/* Comment Action */}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCommentSectionId(activeCommentSectionId === art.id ? null : art.id)
                      }
                      className="flex items-center justify-center gap-2 py-2 hover:bg-[#FAF6F0] dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>{art.comments.length} Comments</span>
                    </button>

                    {/* Share Action */}
                    <button
                      type="button"
                      onClick={() => handleShare(art)}
                      className="flex items-center justify-center gap-2 py-2 hover:bg-[#FAF6F0] dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                  </div>

                  {/* Expandable Comments Discussion Panel */}
                  {activeCommentSectionId === art.id && (
                    <div className="mt-4 border-t border-[#DDD6C9] dark:border-slate-800 pt-4 space-y-3 animate-in fade-in duration-150">
                      {art.comments.length > 0 ? (
                        art.comments.map((comment) => (
                          <div key={comment.id} className="flex items-start gap-2.5 rounded-xl bg-[#FAF6F0] dark:bg-slate-800/60 p-3 text-xs">
                            <div
                              className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                              style={{ backgroundColor: comment.author.color }}
                            >
                              {comment.author.initials}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-[#12100E] dark:text-white">{comment.author.name}</span>
                                <span className="text-[10px] text-[#8C8275]">{comment.createdAt}</span>
                              </div>
                              <p className="text-[#665E55] dark:text-slate-300 mt-1">{comment.content}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-center text-xs text-[#8C8275] py-2">No comments yet. Join the discussion.</p>
                      )}

                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Write a professional comment..."
                          value={commentInputMap[art.id] || ''}
                          onChange={(e) =>
                            setCommentInputMap((prev) => ({ ...prev, [art.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddComment(art.id);
                            }
                          }}
                          className="flex-1 rounded-xl bg-[#FAF6F0] dark:bg-slate-800 border border-[#DDD6C9] dark:border-slate-700 px-3 py-2 text-xs text-[#12100E] dark:text-white focus:outline-hidden"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddComment(art.id)}
                          className="rounded-xl bg-[#12100E] dark:bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-black dark:hover:bg-indigo-500 transition cursor-pointer"
                        >
                          Post
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

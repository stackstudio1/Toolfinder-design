import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Sparkles,
  Trophy,
  RefreshCw,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Send,
  ArrowRight,
  Clock,
  Trash2,
  Scale,
  Bot,
  Star,
  Sliders,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { ToolItem, SEEDED_TOOLS } from '../../data/toolfounderData';
import { ComparisonProfile } from '../../data/comparisonData';
import {
  AIComparisonResult,
  generateLocalAIAnalysis,
} from '../../services/compareEngine';

interface AIComparisonViewProps {
  tools: ToolItem[];
  allTools?: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
  selectedGoal: string;
  onSelectGoal: (goal: string) => void;
  onSelectTool: (tool: ToolItem) => void;
  onToast: (msg: string) => void;
  isContenderBarExpanded?: boolean;
  onToggleContenderBar?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const DEFAULT_RECENT_GOALS = [
  'Full-stack Web App Development',
  'Academic Research with Citations',
  'Long-form Technical Writing & Docs',
  'Video Scripting & B-Roll Generation',
  'Budget-Friendly Everyday Productivity',
  'Enterprise Data Privacy & Security',
];

// Initial eight common factors
const INITIAL_COMMON_FACTORS = [
  'General Use',
  'Coding & Dev',
  'Research',
  'Writing',
  'Images',
  'Video',
  'Business',
  'Budget Friendly',
];

export const AIComparisonView: React.FC<AIComparisonViewProps> = ({
  tools,
  allTools,
  profiles,
  selectedGoal,
  onSelectGoal,
  onSelectTool,
  onToast,
  isContenderBarExpanded,
  onToggleContenderBar,
}) => {
  const [analysis, setAnalysis] = useState<AIComparisonResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Alternative subsection state: Free/Paid filter & See All expander
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [isSeeAllExpanded, setIsSeeAllExpanded] = useState(false);

  // Goal input & recent searches state
  const [goalInput, setGoalInput] = useState(selectedGoal || 'General Use');
  const [isRecentOpen, setIsRecentOpen] = useState(false);
  const [recentGoals, setRecentGoals] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_ai_recent_goals');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_RECENT_GOALS;
  });

  // Dynamic Common Factors state (exactly 8 factors, dynamically updated on unique goal submission)
  const [commonFactors, setCommonFactors] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_ai_common_factors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 8) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_COMMON_FACTORS;
  });

  const recentDropdownRef = useRef<HTMLDivElement>(null);

  // Advanced detailed work-entry state inside Analyse Goal card
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [advancedWorkText, setAdvancedWorkText] = useState('');
  const [advancedValidationError, setAdvancedValidationError] = useState('');
  const [isSubmittingAdvanced, setIsSubmittingAdvanced] = useState(false);

  // Expandable "Why This Recommendation?" state
  const [isWhyExpanded, setIsWhyExpanded] = useState(false);

  // Decision Trade-offs: tool-selection pill state
  const [selectedTradeoffId, setSelectedTradeoffId] = useState<string>(
    tools[0]?.id || ''
  );

  // Chatbot Q&A state
  const [chatQuestion, setChatQuestion] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('tf_ai_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  // Ensure selected tradeoff tool is always valid
  useEffect(() => {
    if (tools.length > 0 && !tools.some((t) => t.id === selectedTradeoffId)) {
      setSelectedTradeoffId(tools[0].id);
    }
  }, [tools, selectedTradeoffId]);

  // Close recent searches dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        recentDropdownRef.current &&
        !recentDropdownRef.current.contains(e.target as Node)
      ) {
        setIsRecentOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Save chat history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_ai_chat_history', JSON.stringify(chatHistory));
    } catch {
      // ignore
    }
  }, [chatHistory]);

  // Persist commonFactors to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_ai_common_factors', JSON.stringify(commonFactors));
    } catch {
      // ignore
    }
  }, [commonFactors]);

  // Keep input in sync when selectedGoal prop changes
  useEffect(() => {
    if (selectedGoal && selectedGoal !== goalInput) {
      setGoalInput(selectedGoal);
    }
  }, [selectedGoal]);

  // Add search to history
  const addRecentGoal = (newGoal: string) => {
    const trimmed = newGoal.trim();
    if (!trimmed) return;
    setRecentGoals((prev) => {
      const filtered = prev.filter((g) => g.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 10);
      try {
        localStorage.setItem('tf_ai_recent_goals', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const removeRecentGoal = (e: React.MouseEvent, goalToRemove: string) => {
    e.stopPropagation();
    setRecentGoals((prev) => {
      const updated = prev.filter((g) => g !== goalToRemove);
      try {
        localStorage.setItem('tf_ai_recent_goals', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const clearAllRecentGoals = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentGoals([]);
    try {
      localStorage.removeItem('tf_ai_recent_goals');
    } catch {
      // ignore
    }
    onToast('Search history cleared');
  };

  // Run AI analysis
  const runAnalysis = async (targetGoal: string, workContext?: string): Promise<boolean> => {
    if (tools.length === 0) return false;
    setLoading(true);
    addRecentGoal(targetGoal);

    try {
      const response = await fetch('/api/compare/ai-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tools, goal: targetGoal, workDescription: workContext }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.winner) {
          const localEngine = generateLocalAIAnalysis(tools, profiles, targetGoal);
          setAnalysis({
            goal: targetGoal,
            summary: data.summary || localEngine.summary,
            winner: data.winner,
            reasons: data.reasons || localEngine.reasons,
            keyDifferences: data.keyDifferences || localEngine.keyDifferences,
            tradeoffs: data.tradeoffs || localEngine.tradeoffs,
            alternative: data.alternative || localEngine.alternative,
            dataQuality: localEngine.dataQuality,
          });
          setLoading(false);
          return true;
        }
      }
    } catch {
      // Fallback to local deterministic comparison engine
    }

    const localResult = generateLocalAIAnalysis(tools, profiles, targetGoal);
    setAnalysis(localResult);
    setLoading(false);
    return true;
  };

  const handleAdvancedCancel = () => {
    setAdvancedWorkText('');
    setAdvancedValidationError('');
    setIsAdvancedOpen(false);
  };

  const handleAdvancedSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = advancedWorkText.trim();
    if (!trimmed) {
      setAdvancedValidationError('Please describe your work, requirements, or constraints before submitting.');
      return;
    }

    setAdvancedValidationError('');
    setIsSubmittingAdvanced(true);

    try {
      const currentGoal = goalInput.trim() || selectedGoal || 'General Use';
      const success = await runAnalysis(currentGoal, trimmed);
      if (success) {
        setIsAdvancedOpen(false);
        setAdvancedWorkText('');
        onToast('Analysis updated with your detailed requirements');
      } else {
        setAdvancedValidationError('Analysis request could not be completed. Please try again.');
      }
    } catch {
      setAdvancedValidationError('Submission failed. Your text has been preserved so you can retry.');
    } finally {
      setIsSubmittingAdvanced(false);
    }
  };

  useEffect(() => {
    runAnalysis(selectedGoal || 'General Use');
  }, [tools, selectedGoal]);

  const handleGoalSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const target = goalInput.trim() || 'General Use';

    // Dynamic Common Factor Replacement:
    // If user's goal is a new unique factor not already present (case-insensitive & trimmed),
    // remove the oldest (first) factor to make room, append new factor at the end, maintaining exactly 8 factors.
    const normalizedTarget = target.toLowerCase();
    const alreadyExists = commonFactors.some(
      (f) => f.trim().toLowerCase() === normalizedTarget
    );

    if (!alreadyExists) {
      setCommonFactors((prev) => {
        // Remove the oldest factor (first item) and append the new factor at the end
        const updated = [...prev.slice(1), target];
        try {
          localStorage.setItem('tf_ai_common_factors', JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    }

    setIsRecentOpen(false);
    onSelectGoal(target);
    runAnalysis(target);
    onToast(`Analysing for: ${target}`);
  };

  const handleSelectFactor = (factor: string) => {
    setGoalInput(factor);
    setIsRecentOpen(false);
    onSelectGoal(factor);
    runAnalysis(factor);
    onToast(`Applied factor: ${factor}`);
  };

  // Chatbot Q&A execution
  const handleAskQuestion = async (userQuery?: string) => {
    const q = (userQuery || chatQuestion).trim();
    if (!q || isAnswering) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setChatQuestion('');
    setIsAnswering(true);
    setIsHistoryExpanded(true);

    try {
      const res = await fetch('/api/compare/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tools, question: q, goal: selectedGoal }),
      });

      if (res.ok) {
        const data = await res.json();
        setChatHistory((prev) => [
          ...prev,
          {
            id: `ai_${Date.now()}`,
            sender: 'ai',
            text: data.answer,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsAnswering(false);
        return;
      }
    } catch {
      // ignore
    }

    // Grounded fallback response
    const winTool = tools.find((t) => t.id === analysis?.winner.toolId) || tools[0];
    const alt = tools.find((t) => t.id === analysis?.alternative.toolId) || tools[1] || tools[0];

    const fallbackAnswer = `Based on verified benchmark records: ${winTool.name} holds a ${winTool.rating}★ rating at ${winTool.pricingText}, optimal for ${winTool.reason}. In contrast, ${alt.name} is priced at ${alt.pricingText} and excels at ${alt.reason}. Context window for ${winTool.name} is ${winTool.contextWindow || 'Standard'} vs ${alt.contextWindow || 'Standard'} for ${alt.name}.`;

    setChatHistory((prev) => [
      ...prev,
      {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: fallbackAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setIsAnswering(false);
  };

  // Find winner and alternative tools
  const winnerTool =
    tools.find(
      (t) =>
        t.id === analysis?.winner.toolId ||
        t.name.toLowerCase() === analysis?.winner.toolName.toLowerCase()
    ) || tools[0];

  // Exclude tools already selected for the current comparison
  const comparedIds = useMemo(() => new Set(tools.map((t) => t.id)), [tools]);
  const fullCatalog = allTools && allTools.length > 0 ? allTools : SEEDED_TOOLS;

  // Verified pricing helpers
  const hasFreePlan = (t: ToolItem) => {
    const pt = (t.pricingType || '').toLowerCase();
    const text = (t.pricingText || '').toLowerCase();
    return (
      pt === 'free' ||
      pt === 'freemium' ||
      pt === 'open source' ||
      t.monthlyCost === 0 ||
      text.includes('free')
    );
  };

  const hasPaidPlan = (t: ToolItem) => {
    const pt = (t.pricingType || '').toLowerCase();
    const text = (t.pricingText || '').toLowerCase();
    return (
      pt === 'paid' ||
      pt === 'freemium' ||
      t.monthlyCost > 0 ||
      text.includes('$') ||
      text.includes('/mo')
    );
  };

  // Rank candidate alternatives based on selected tools, goal, and verified suitability
  const rankedAlternatives = useMemo(() => {
    const candidates = fullCatalog.filter((t) => !comparedIds.has(t.id));
    const goalLower = (selectedGoal || 'General Use').toLowerCase();
    const winnerCat = winnerTool?.category;

    const scored = candidates.map((cand) => {
      let score = (cand.rating || 4.5) * 10;

      // Goal alignment
      if (goalLower.includes('code') || goalLower.includes('dev')) {
        if (cand.category === 'Coding') score += 35;
      } else if (goalLower.includes('video') || goalLower.includes('film') || goalLower.includes('media')) {
        if (cand.category === 'Video') score += 35;
      } else if (goalLower.includes('image') || goalLower.includes('design') || goalLower.includes('art')) {
        if (cand.category === 'Image') score += 35;
      } else if (goalLower.includes('research') || goalLower.includes('paper') || goalLower.includes('study') || goalLower.includes('student')) {
        if (cand.category === 'Research') score += 35;
      } else if (goalLower.includes('writing') || goalLower.includes('copy') || goalLower.includes('doc')) {
        if (cand.category === 'Writing') score += 35;
      } else if (goalLower.includes('business')) {
        if (cand.category === 'Productivity' || cand.category === 'Writing') score += 30;
      }

      // Category alignment with compared winner
      if (winnerCat && cand.category === winnerCat) {
        score += 20;
      }

      // Mentioned in winner's alternatives list
      if (
        winnerTool?.alternatives?.some(
          (a) =>
            a.toLowerCase() === cand.name.toLowerCase() ||
            a.toLowerCase() === cand.id.toLowerCase()
        )
      ) {
        score += 25;
      }

      // Popularity weight
      score += Math.min((cand.saves || 0) / 2000, 15);

      return { tool: cand, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.tool);
  }, [fullCatalog, comparedIds, selectedGoal, winnerTool]);

  // Filter alternatives by Free or Paid
  const filteredAlternatives = useMemo(() => {
    return rankedAlternatives.filter((tool) => {
      if (pricingFilter === 'free') return hasFreePlan(tool);
      if (pricingFilter === 'paid') return hasPaidPlan(tool);
      return true;
    });
  }, [rankedAlternatives, pricingFilter]);

  const bestAlternative = filteredAlternatives[0];

  // Displayed alternatives:
  // If collapsed: only best alternative
  // If expanded: up to 8 suitable alternatives with the best alternative at the top
  const displayedAlternatives = isSeeAllExpanded
    ? filteredAlternatives.slice(0, 8)
    : bestAlternative
    ? [bestAlternative]
    : [];

  const handleFilterToggle = (filter: 'free' | 'paid') => {
    setPricingFilter((prev) => (prev === filter ? 'all' : filter));
  };

  // Currently inspected tool in Decision Trade-offs
  const activeTradeoffTool =
    tools.find((t) => t.id === selectedTradeoffId) || winnerTool || tools[0];

  const activeTradeoffData = analysis?.tradeoffs.find(
    (t) => t.toolName.toLowerCase() === activeTradeoffTool?.name.toLowerCase()
  );

  // Dynamic suggested questions
  const suggestedQuestions = [
    `Why pick ${winnerTool?.name || 'the winner'} over ${bestAlternative?.name || 'the alternative'}?`,
    `Which tool has the best free tier or trial?`,
    `How do their context windows & reasoning compare?`,
    `Which is best for developer API integration?`,
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* =========================================================================
          1. AI COMPARISON PAGE HEADING & SUBTITLE AT THE TOP
          ========================================================================= */}
      <div className="flex items-center justify-between pb-1 flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#12100E] font-serif font-serif-heading flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <span>AI Comparison</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#665E55]">
            Intelligent synthesis and goal-driven recommendations backed by verified benchmark data.
          </p>
        </div>

        {onToggleContenderBar && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleContenderBar}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all shadow-2xs ${
                isContenderBarExpanded
                  ? 'border-[#12100E] bg-[#12100E] text-white'
                  : 'border-[#DDD6C9] bg-white text-[#12100E] hover:border-[#12100E]'
              }`}
            >
              <span>Added Tools</span>
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${isContenderBarExpanded ? 'bg-white/20 text-white' : 'bg-[#FAF6F0] text-[#12100E] border border-[#DDD6C9]'}`}>
                {tools.length}/5
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isContenderBarExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* =========================================================================
          2. ANALYSE GOAL SECTION SPANNING THE FULL AVAILABLE WIDTH
          ========================================================================= */}
      <section className="rounded-2xl border border-[#DDD6C9] bg-white p-5 sm:p-6 shadow-2xs">
        {/* Section icon, heading, and subtitle at the top */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEAE1]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 border border-purple-200 text-purple-700">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#12100E]">Analyse Goal</h2>
              <p className="text-xs text-[#665E55]">
                Define your objective to evaluate contenders with goal-weighted evidence.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-[#8C8275] hidden sm:inline-block">
            {tools.length} Tools Loaded
          </span>
        </div>

        {/* A long, slender search input on the next row + Analyse button at far-right */}
        <div className="relative" ref={recentDropdownRef}>
          <form
            onSubmit={handleGoalSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <div className="relative flex-1 flex items-center rounded-xl border border-[#DDD6C9] bg-[#FAF6F0] focus-within:border-purple-600 focus-within:bg-white transition-all shadow-xs">
              <Search className="h-4 w-4 text-[#8C8275] ml-3.5 shrink-0" />
              <input
                type="text"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                onFocus={() => {
                  if (recentGoals.length > 0) setIsRecentOpen(true);
                }}
                placeholder="Type your work or goal... (e.g., Full-stack development, Academic research, Video editing)"
                className="w-full bg-transparent px-3 py-2.5 text-xs font-medium text-[#12100E] placeholder-[#8C8275] focus:outline-hidden"
              />

              {/* Dropdown / pull-up arrow at right end of input */}
              <button
                type="button"
                onClick={() => setIsRecentOpen(!isRecentOpen)}
                className="p-2 text-[#8C8275] hover:text-[#12100E] transition-colors mr-1"
                title="Toggle recent searches"
                aria-label="Recent searches dropdown"
              >
                {isRecentOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Prominent Analyse Button at far-right */}
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:from-purple-800 hover:to-indigo-800 active:scale-[0.98] transition-all disabled:opacity-50 shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Analysing...' : 'Analyse'}</span>
            </button>
          </form>

          {/* Recent Searches Floating Dropdown */}
          {isRecentOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-xl border border-[#DDD6C9] bg-white p-3 shadow-lg backdrop-blur-md animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#EFEAE1] px-1">
                <span className="text-[10px] font-bold text-[#8C8275] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  <span>Recent Goals &amp; Searches</span>
                </span>
                {recentGoals.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllRecentGoals}
                    className="text-[10px] text-[#8C8275] hover:text-red-600 transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="h-2.5 w-2.5" />
                    <span>Clear history</span>
                  </button>
                )}
              </div>

              {recentGoals.length === 0 ? (
                <div className="py-4 text-center text-xs text-[#8C8275]">
                  No recent searches yet. Type a goal above to get started.
                </div>
              ) : (
                <div className="max-h-52 overflow-y-auto space-y-1">
                  {recentGoals.map((rg, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setGoalInput(rg);
                        setIsRecentOpen(false);
                        onSelectGoal(rg);
                        runAnalysis(rg);
                        onToast(`Loaded goal: ${rg}`);
                      }}
                      className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-[#12100E] hover:bg-[#FAF6F0] cursor-pointer transition-colors"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Clock className="h-3 w-3 text-[#8C8275] group-hover:text-purple-600 shrink-0" />
                        <span className="truncate">{rg}</span>
                      </span>
                      <button
                        type="button"
                        onClick={(e) => removeRecentGoal(e, rg)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[#8C8275] hover:text-red-500 transition-opacity"
                        title="Remove from history"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Common Factors label and personalization hint below search row */}
        <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#12100E]">Common Factors</span>
            <span className="text-[11px] text-[#8C8275]">
              (Select a factor to personalize your comparison weights)
            </span>
          </div>
        </div>

        {/* Exactly eight common-factor buttons arranged horizontally, wrapping responsively */}
        <div className="mt-2.5 flex items-center gap-2 flex-wrap">
          {commonFactors.map((factor, idx) => {
            const isSelected = selectedGoal.trim().toLowerCase() === factor.trim().toLowerCase();
            return (
              <button
                key={`${factor}-${idx}`}
                type="button"
                onClick={() => handleSelectFactor(factor)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-purple-100 text-purple-900 border border-purple-300 font-semibold shadow-2xs'
                    : 'bg-[#FAF6F0] border border-[#DDD6C9] text-[#665E55] hover:border-purple-300 hover:bg-white hover:text-[#12100E]'
                }`}
              >
                {factor}
              </button>
            );
          })}
        </div>

        {/* Full-width Advanced button at the bottom of the card */}
        <div className="mt-4 pt-3 border-t border-[#EFEAE1]">
          <button
            type="button"
            onClick={() => {
              setIsAdvancedOpen(!isAdvancedOpen);
              setAdvancedValidationError('');
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] py-2 px-4 text-xs font-semibold text-[#12100E] hover:bg-white hover:border-purple-300 transition-all shadow-2xs"
          >
            <Sliders className="h-3.5 w-3.5 text-purple-600" />
            <span>{isAdvancedOpen ? 'Advance' : 'Advanced'}</span>
            {isAdvancedOpen ? (
              <ChevronUp className="h-3.5 w-3.5 text-[#8C8275]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[#8C8275]" />
            )}
          </button>

          {/* Expandable Advanced Work-Description Panel */}
          {isAdvancedOpen && (
            <div className="mt-3 p-4 rounded-xl border border-purple-100 bg-[#FAF8F5] space-y-3 animate-in fade-in duration-150">
              <div>
                <label
                  htmlFor="advanced-work-input"
                  className="block text-xs font-bold text-[#12100E] mb-1"
                >
                  Describe Your Work in Detail
                </label>
                <textarea
                  id="advanced-work-input"
                  rows={4}
                  value={advancedWorkText}
                  onChange={(e) => {
                    setAdvancedWorkText(e.target.value);
                    if (advancedValidationError) setAdvancedValidationError('');
                  }}
                  placeholder="Describe your work, requirements, priorities, constraints, and expected results..."
                  className="w-full rounded-xl border border-[#DDD6C9] bg-white p-3 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-purple-600 focus:outline-hidden transition-all shadow-2xs resize-y"
                />
                {advancedValidationError && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{advancedValidationError}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#EFEAE1]">
                <button
                  type="button"
                  onClick={handleAdvancedCancel}
                  disabled={isSubmittingAdvanced}
                  className="rounded-lg border border-[#DDD6C9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#665E55] hover:bg-[#FAF6F0] hover:text-[#12100E] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAdvancedSubmit}
                  disabled={isSubmittingAdvanced}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 px-4 py-1.5 text-xs font-semibold text-white shadow-xs hover:from-purple-800 hover:to-indigo-800 transition-all disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isSubmittingAdvanced ? 'animate-spin' : ''}`}
                  />
                  <span>{isSubmittingAdvanced ? 'Analysing...' : 'Submit'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          3. TWO-COLUMN LAYOUT UNDERNEATH THE ANALYSE GOAL SECTION
          Balanced side-by-side on desktop (lg:grid-cols-2), stacked on mobile
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* =====================================================================
            LEFT COLUMN:
            1. Best Overall + Why This Recommendation
            2. Decision Trade-offs
            ===================================================================== */}
        <div className="space-y-6">
          {/* LEFT 1: BEST OVERALL + WHY THIS RECOMMENDATION */}
          <section className="rounded-2xl border border-purple-200/80 bg-white p-6 shadow-2xs relative overflow-hidden">
            {/* Subtle purple accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500" />

            {/* Section Icon & Heading */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEAE1]">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 border border-purple-200 text-purple-700">
                  <Trophy className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#12100E]">Best Overall</h3>
                  <p className="text-xs text-[#665E55]">
                    Goal-weighted top recommendation based on verified metrics
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 text-purple-900 border border-purple-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Winner
              </span>
            </div>

            {/* Recommended Tool Card */}
            {winnerTool && (
              <div className="rounded-xl border border-purple-100 bg-[#FAF8F5] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white shadow-2xs shrink-0"
                      style={{ backgroundColor: winnerTool.color }}
                    >
                      {winnerTool.initials}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#12100E] font-serif font-serif-heading">
                        {winnerTool.name}
                      </h4>
                      <div className="text-xs text-[#665E55]">
                        {winnerTool.category} • {winnerTool.provider}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end font-mono text-sm font-bold text-[#12100E]">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      <span>{winnerTool.rating}</span>
                    </div>
                    <div className="text-[11px] text-[#665E55]">
                      {winnerTool.saves > 0 ? `${winnerTool.saves.toLocaleString()} saves` : 'Verified benchmark'}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-purple-900">
                      {winnerTool.pricingText}
                    </div>
                  </div>
                </div>

                {/* Recommendation summary */}
                <div className="mt-3 text-xs text-[#12100E] leading-relaxed font-medium bg-white/70 p-2.5 rounded-lg border border-[#EFEAE1]">
                  {analysis?.winner.oneLiner ||
                    `${winnerTool.name} emerges as the leading pick for ${selectedGoal} based on prompt accuracy, model stability, and proven workflow capability.`}
                </div>

                {/* Expandable “Why This Recommendation?” row at the bottom of the tool card */}
                <div className="mt-3 pt-3 border-t border-[#EFEAE1]">
                  <button
                    type="button"
                    onClick={() => setIsWhyExpanded(!isWhyExpanded)}
                    className="w-full flex items-center justify-between text-xs font-bold text-purple-900 hover:text-purple-700 transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Why This Recommendation?</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#8C8275] font-normal">
                      <span>{isWhyExpanded ? 'Hide Evidence' : 'Show Evidence'}</span>
                      {isWhyExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {/* Expandable evidence details strictly inside the card */}
                  {isWhyExpanded && (
                    <div className="mt-3 space-y-2 pt-2 border-t border-purple-100/60 animate-in fade-in duration-150">
                      {(
                        analysis?.reasons || [
                          `${winnerTool.name} holds highest verified score for ${selectedGoal}.`,
                          `Context window (${winnerTool.contextWindow || 'Standard'}) ensures sustained session coherence.`,
                          `Reliable economics starting at ${winnerTool.pricingText}.`,
                        ]
                      ).map((reason, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#12100E] leading-relaxed p-2 rounded-lg bg-white border border-[#EFEAE1]"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </div>
                      ))}

                      {/* Evidence confidence report */}
                      {analysis?.dataQuality && (
                        <div className="flex items-center justify-between pt-2 text-[10px] text-[#665E55]">
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="h-3 w-3 text-emerald-600" />
                            <span>Confidence: {analysis.dataQuality.level} ({analysis.dataQuality.score}%)</span>
                          </span>
                          <span className="font-mono text-[#8C8275]">Source-verified specs</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* LEFT 2: DECISION TRADE-OFFS */}
          <section className="rounded-2xl border border-[#DDD6C9] bg-white p-6 shadow-2xs">
            {/* Section icon, heading, and short subtitle */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEAE1]">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700">
                  <Scale className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#12100E]">Decision Trade-offs</h3>
                  <p className="text-xs text-[#665E55]">
                    Evaluate what you gain and compromise for each contender
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-mono text-[#8C8275] uppercase">
                Gains vs Gives Up
              </span>
            </div>

            {/* Tool-selection pill buttons in a horizontal row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {tools.map((tool) => {
                const isActive = tool.id === selectedTradeoffId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setSelectedTradeoffId(tool.id)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-[#12100E] text-white shadow-xs'
                        : 'border border-[#DDD6C9] bg-[#FAF6F0] text-[#665E55] hover:bg-white hover:text-[#12100E]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: tool.color }}
                    />
                    <span>{tool.name}</span>
                    {tool.id === winnerTool?.id && (
                      <span className="rounded-full bg-purple-200 text-purple-900 px-1.5 py-0.2 text-[9px] font-bold">
                        ★
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected tool's detailed trade-offs beneath the pills */}
            {activeTradeoffTool && (
              <div className="mt-3.5 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#665E55] pb-2 border-b border-[#EFEAE1]">
                  <span className="font-bold text-[#12100E]">
                    Viewing: {activeTradeoffTool.name}
                  </span>
                  <span className="font-mono text-[11px]">
                    {activeTradeoffTool.pricingText}
                  </span>
                </div>

                {/* Separate Gains and Gives Up groups */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Gains Group */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-900 text-xs uppercase tracking-wider">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>What You Gain</span>
                    </div>
                    <p className="text-xs text-emerald-950 font-medium leading-relaxed">
                      {activeTradeoffData?.gain ||
                        activeTradeoffTool.strengths[0] ||
                        'High prompt consistency and proven workflow execution.'}
                    </p>
                    {activeTradeoffTool.strengths[1] && (
                      <p className="text-[11px] text-emerald-900/80 leading-relaxed border-t border-emerald-200/60 pt-1.5">
                        • {activeTradeoffTool.strengths[1]}
                      </p>
                    )}
                  </div>

                  {/* Gives Up Group */}
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-amber-900 text-xs uppercase tracking-wider">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                      <span>What You Give Up</span>
                    </div>
                    <p className="text-xs text-amber-950 font-medium leading-relaxed">
                      {activeTradeoffData?.giveUp ||
                        activeTradeoffTool.cons[0] ||
                        'Higher subscription tier or compute queue limits during peak hours.'}
                    </p>
                    {activeTradeoffTool.cons[1] && (
                      <p className="text-[11px] text-amber-900/80 leading-relaxed border-t border-amber-200/60 pt-1.5">
                        • {activeTradeoffTool.cons[1]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* =====================================================================
            RIGHT COLUMN:
            1. Alternative
            2. Chatbot, including suggested questions and History
            ===================================================================== */}
        <div className="space-y-6">
          {/* RIGHT 1: ALTERNATIVE */}
          <section className="rounded-2xl border border-blue-200/80 bg-white p-6 shadow-2xs relative overflow-hidden">
            {/* Subtle blue accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />

            {/* Section Icon, Heading, and Compact Free / Paid Filters */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEAE1] flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#12100E]">Alternative</h3>
                  <p className="text-xs text-[#665E55]">
                    Compelling runners-up depending on budget and specialization
                  </p>
                </div>
              </div>

              {/* Free and Paid Filter Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleFilterToggle('free')}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
                    pricingFilter === 'free'
                      ? 'bg-[#12100E] text-white shadow-xs'
                      : 'border border-[#DDD6C9] bg-[#FAF8F5] text-[#665E55] hover:bg-white hover:text-[#12100E]'
                  }`}
                >
                  Free
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterToggle('paid')}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
                    pricingFilter === 'paid'
                      ? 'bg-[#12100E] text-white shadow-xs'
                      : 'border border-[#DDD6C9] bg-[#FAF8F5] text-[#665E55] hover:bg-white hover:text-[#12100E]'
                  }`}
                >
                  Paid
                </button>
              </div>
            </div>

            {/* Alternative tools as compact horizontal rows */}
            {displayedAlternatives.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-[#DDD6C9] bg-[#FAF8F5] text-center text-xs text-[#8C8275]">
                No alternative tools with a verified {pricingFilter} plan found for this goal.
              </div>
            ) : (
              <div className="space-y-2.5">
                {displayedAlternatives.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => onSelectTool(alt)}
                    className="group flex items-center justify-between p-3 rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] hover:border-blue-400 hover:bg-white transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Tool icon */}
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white shrink-0 shadow-2xs"
                        style={{ backgroundColor: alt.color }}
                      >
                        {alt.initials}
                      </div>

                      {/* Tool name & short description */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#12100E] group-hover:text-blue-700 transition-colors truncate">
                            {alt.name}
                          </span>
                          <span className="flex items-center gap-0.5 font-mono text-[10px] text-[#8C8275]">
                            <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                            <span>{alt.rating}</span>
                          </span>
                        </div>
                        <p className="text-[11px] text-[#665E55] truncate max-w-xs sm:max-w-sm">
                          {alt.reason || alt.description}
                        </p>
                      </div>
                    </div>

                    {/* Pricing label aligned toward the right */}
                    <div className="text-right shrink-0 ml-3">
                      <span className="font-mono text-xs font-semibold text-[#12100E] block">
                        {alt.pricingText}
                      </span>
                      <span className="text-[10px] text-[#8C8275]">
                        {alt.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Below the first alternative, display See All control */}
            {filteredAlternatives.length > 1 && (
              <button
                type="button"
                onClick={() => setIsSeeAllExpanded(!isSeeAllExpanded)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] py-2 px-3 text-xs font-semibold text-[#12100E] hover:bg-white hover:border-blue-300 transition-all shadow-2xs mt-3"
              >
                <span>
                  {isSeeAllExpanded
                    ? 'See Less'
                    : `See All (${filteredAlternatives.length})`}
                </span>
                {isSeeAllExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5 text-[#8C8275]" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-[#8C8275]" />
                )}
              </button>
            )}

            {/* When to Choose Alternative Condition Callout */}
            {bestAlternative && (
              <div className="mt-4 rounded-xl border border-blue-200/70 bg-blue-50/40 p-3.5">
                <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block mb-1">
                  When to Choose the Alternative
                </span>
                <p className="text-xs font-medium text-blue-950 leading-relaxed">
                  {analysis?.alternative.condition ||
                    `Choose ${bestAlternative.name} if your priority shifts towards specialized ${bestAlternative.category.toLowerCase()} tasks or if you require ${bestAlternative.pricingText}.`}
                </p>
              </div>
            )}
          </section>

          {/* RIGHT 2: CHATBOT */}
          <section className="rounded-2xl border border-[#DDD6C9] bg-white p-6 shadow-2xs">
            {/* Section icon, heading, and subtitle */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EFEAE1]">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 border border-purple-200 text-purple-700">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#12100E]">Chatbot Assistant</h3>
                  <p className="text-xs text-[#665E55]">
                    Ask grounded comparison questions answered from verified dataset
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-mono text-[#8C8275] bg-[#FAF6F0] px-2 py-0.5 rounded-md border border-[#DDD6C9]">
                Grounded
              </span>
            </div>

            {/* Question input with send button on the right */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskQuestion();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask e.g. Which tool has lower latency for production?"
                value={chatQuestion}
                onChange={(e) => setChatQuestion(e.target.value)}
                disabled={isAnswering}
                className="flex-1 rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] px-3.5 py-2.5 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-purple-600 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
              />
              <button
                type="submit"
                disabled={!chatQuestion.trim() || isAnswering}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#12100E] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-stone-800 disabled:opacity-40 transition-colors shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Ask</span>
              </button>
            </form>

            {/* Suggested questions label */}
            <div className="mt-4">
              <span className="text-[10px] font-bold text-[#8C8275] uppercase tracking-wider block mb-2">
                Suggested Questions
              </span>

              {/* Suggested-question pill buttons arranged in responsive rows */}
              <div className="flex flex-wrap gap-1.5">
                {suggestedQuestions.map((sq, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleAskQuestion(sq)}
                    disabled={isAnswering}
                    className="rounded-full border border-[#DDD6C9] bg-[#FAF8F5] px-2.5 py-1 text-[11px] text-[#12100E] hover:border-purple-600 hover:bg-white hover:text-purple-900 transition-all text-left"
                  >
                    {sq}
                  </button>
                ))}
              </div>
            </div>

            {/* Latest answer preview if collapsed and history exists */}
            {!isHistoryExpanded && chatHistory.length > 0 && (
              <div className="mt-3.5 rounded-xl border border-purple-200/70 bg-purple-50/30 p-3 text-xs animate-in fade-in duration-150">
                <div className="flex items-center justify-between text-[10px] text-purple-800 font-bold mb-1">
                  <span>Latest Answer</span>
                  <button
                    type="button"
                    onClick={() => setIsHistoryExpanded(true)}
                    className="hover:underline font-mono"
                  >
                    View All ({chatHistory.length})
                  </button>
                </div>
                <p className="text-[#12100E] line-clamp-3 font-medium">
                  {chatHistory[chatHistory.length - 1].text}
                </p>
              </div>
            )}

            {/* Expandable History control at the bottom */}
            <div className="mt-4 pt-3 border-t border-[#EFEAE1]">
              <button
                type="button"
                onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
                className="w-full flex items-center justify-between rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] py-2 px-3 text-xs font-semibold text-[#12100E] hover:bg-white hover:border-purple-300 transition-all shadow-2xs"
              >
                <span>Conversation History ({chatHistory.length})</span>
                {isHistoryExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5 text-[#8C8275]" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-[#8C8275]" />
                )}
              </button>

              {/* Expandable History Content */}
              {isHistoryExpanded && (
                <div className="mt-3 space-y-2.5 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between text-[10px] text-[#8C8275]">
                    <span>Saved queries &amp; responses</span>
                    {chatHistory.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setChatHistory([])}
                        className="text-red-600 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                        <span>Clear History</span>
                      </button>
                    )}
                  </div>

                  {chatHistory.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#DDD6C9] bg-[#FAF8F5] p-4 text-center text-xs text-[#8C8275]">
                      No conversation history yet. Ask a question or click a suggested question above.
                    </div>
                  ) : (
                    <div className="max-h-60 overflow-y-auto space-y-2.5 rounded-xl border border-[#DDD6C9] bg-[#FAF8F5] p-3 text-xs">
                      {chatHistory.map((msg) => (
                        <div
                          key={msg.id}
                          className={`rounded-xl p-3 leading-relaxed ${
                            msg.sender === 'user'
                              ? 'ml-6 bg-[#12100E] text-white font-medium shadow-2xs'
                              : 'mr-6 bg-white border border-[#DDD6C9] text-[#12100E] shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] opacity-75 mb-1 font-mono">
                            <span>{msg.sender === 'user' ? 'You' : 'Toolfounder AI'}</span>
                            <span>{msg.timestamp}</span>
                          </div>
                          <p>{msg.text}</p>
                        </div>
                      ))}

                      {isAnswering && (
                        <div className="flex items-center gap-2 p-2.5 text-xs text-purple-700 italic">
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          <span>Consulting verified benchmarks...</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

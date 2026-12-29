import React, { useState } from 'react';
import {
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  Lightbulb,
  Bookmark,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { AITool } from '../data/toolsData';

interface MatchmakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  allTools: AITool[];
  onBookmarkTool: (toolId: string) => void;
  onSelectTool: (tool: AITool) => void;
}

interface MatchResult {
  summary: string;
  recommendedTools: {
    name: string;
    role: string;
    reason: string;
  }[];
  workflowSteps: string[];
  estimatedCost: string;
  freeAlternative: string;
  proTip: string;
}

export const MatchmakerModal: React.FC<MatchmakerModalProps> = ({
  isOpen,
  onClose,
  allTools,
  onBookmarkTool,
  onSelectTool,
}) => {
  const [goal, setGoal] = useState('');
  const [budget, setBudget] = useState('Flexible / Best Value');
  const [userRole, setUserRole] = useState('Creator / Professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedAll, setSavedAll] = useState(false);

  if (!isOpen) return null;

  const presets = [
    {
      label: 'Podcast to Viral Shorts',
      query: 'I want to turn my 1-hour audio and video podcast into 10 viral YouTube Shorts and TikToks with auto-captions and AI b-roll.',
    },
    {
      label: 'Full-Stack Web App',
      query: 'I need to design, build, test, and deploy a full-stack React and Node application with clean components as fast as possible.',
    },
    {
      label: 'Scientific Literature Review',
      query: 'I need to conduct a peer-reviewed research synthesis comparing effect sizes and clinical study outcomes without hallucination.',
    },
    {
      label: 'E-Commerce Ad Campaigns',
      query: 'I want to generate conversion-ready lifestyle product visuals, remove background clutter, and write high-CTR advertising headlines.',
    },
  ];

  const handleRunMatchmaker = async (inputGoal?: string) => {
    const textToSubmit = inputGoal || goal;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setSavedAll(false);

    try {
      const res = await fetch('/api/matchmaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: textToSubmit,
          budget,
          userRole,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      console.error('Matchmaker request failed:', err);
      setError('Failed to reach AI matchmaker. Please check your connection or try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAllToStack = () => {
    if (!result) return;
    result.recommendedTools.forEach((rec) => {
      const matched = allTools.find(
        (t) => t.name.toLowerCase().includes(rec.name.toLowerCase()) || rec.name.toLowerCase().includes(t.name.toLowerCase())
      );
      if (matched) {
        onBookmarkTool(matched.id);
      }
    });
    setSavedAll(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-indigo-500/30 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/30 text-indigo-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI Stack Matchmaker</h2>
              <div className="text-xs text-slate-400">Powered by Gemini 3.8 Flash</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Preset Prompts */}
          <div>
            <div className="text-xs font-semibold text-slate-400">Quick Workflow Templates:</div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setGoal(p.query);
                    handleRunMatchmaker(p.query);
                  }}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-left transition-all hover:border-indigo-500/60 hover:bg-slate-800/80 cursor-pointer"
                >
                  <div className="text-xs font-bold text-white">{p.label}</div>
                  <div className="mt-1 text-[11px] text-slate-400 line-clamp-2">{p.query}</div>
                </button>
              ))}
            </div>
          </div>

          {/* User Input Section */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-300">
              Or describe your exact project goal or workflow problem:
            </label>
            <textarea
              rows={3}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., I want to build an automated research newsletter that discovers emerging AI papers, summarizes them into conversational emails, and publishes them weekly..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950/80 p-3.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />

            {/* Filter controls: Budget & Role */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Target Budget</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="Flexible / Best Value">Flexible (Best Quality & Speed)</option>
                  <option value="Low Cost ($10 - $30 / mo)">Low Cost ($10 - $30 / mo)</option>
                  <option value="100% Free / Open Source">100% Free / Open Source Only</option>
                  <option value="Enterprise / Team ($100+/mo)">Enterprise / High Volume</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Your Role / Domain</label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="Creator / Video Producer">Creator / Video Producer</option>
                  <option value="Software Developer / Engineer">Software Developer / Engineer</option>
                  <option value="Researcher / Academic">Researcher / Academic</option>
                  <option value="Founder / Solopreneur">Founder / Solopreneur</option>
                  <option value="Marketing & Growth Lead">Marketing & Growth Lead</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => handleRunMatchmaker()}
                disabled={loading || !goal.trim()}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-indigo-500 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Architecting Stack...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate AI Stack & Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Loading Skeleton */}
          {loading && (
            <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/40 p-5 animate-pulse">
              <div className="h-4 w-3/4 bg-slate-800 rounded"></div>
              <div className="h-16 w-full bg-slate-800/60 rounded"></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-24 bg-slate-800/40 rounded"></div>
                <div className="h-24 bg-slate-800/40 rounded"></div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4 text-xs text-rose-300">
              {error}
            </div>
          )}

          {/* Results Output */}
          {result && (
            <div className="space-y-6 rounded-2xl border border-indigo-500/30 bg-slate-950/90 p-6 shadow-inner">
              {/* Executive Summary */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                    Recommended Strategy
                  </span>
                  <button
                    onClick={handleSaveAllToStack}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                  >
                    <Bookmark className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{savedAll ? 'Saved to Stack!' : 'Save Stack to My Collection'}</span>
                  </button>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {result.summary}
                </p>
              </div>

              {/* Recommended Tools Grid */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Core Tool Stack
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {result.recommendedTools.map((rec, i) => {
                    const matchedTool = allTools.find(
                      (t) =>
                        t.name.toLowerCase() === rec.name.toLowerCase() ||
                        t.name.toLowerCase().includes(rec.name.toLowerCase()) ||
                        rec.name.toLowerCase().includes(t.name.toLowerCase())
                    );

                    return (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 transition-all hover:border-slate-700"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-white">{rec.name}</div>
                            <div className="text-xs font-medium text-indigo-400">{rec.role}</div>
                          </div>
                          {matchedTool && (
                            <button
                              onClick={() => {
                                onClose();
                                onSelectTool(matchedTool);
                              }}
                              className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                            >
                              <span>Inspect</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-slate-300 leading-normal">
                          {rec.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step-by-Step Workflow Pipeline */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Step-by-Step Execution Pipeline
                </h4>
                <div className="space-y-2.5">
                  {result.workflowSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-lg border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600/30 font-mono text-[11px] font-bold text-indigo-300">
                        {idx + 1}
                      </span>
                      <span className="text-slate-300 leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cost & Free Alternative Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                  <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-400">
                    <DollarSign className="h-4 w-4 text-emerald-400" />
                    <span>Estimated Monthly Cost</span>
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                    {result.estimatedCost}
                  </div>
                  <div className="mt-2 text-slate-400">
                    <span className="font-semibold text-slate-300">Free Alternative: </span>
                    {result.freeAlternative}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                  <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-indigo-400">
                    <Lightbulb className="h-4 w-4" />
                    <span>Insider Pro-Tip</span>
                  </div>
                  <p className="mt-2 text-slate-300 leading-relaxed">
                    {result.proTip}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

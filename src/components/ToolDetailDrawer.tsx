import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Heart,
  GitCompare,
  Star,
  Check,
  AlertCircle,
  Copy,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';

interface ToolDetailDrawerProps {
  tool: ToolItem | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  allTools: ToolItem[];
  onSelectAlternative: (tool: ToolItem) => void;
  onToast: (msg: string) => void;
}

type DrawerTab = 'overview' | 'pricing' | 'specs' | 'benchmarks' | 'pros-cons' | 'alternatives';

export const ToolDetailDrawer: React.FC<ToolDetailDrawerProps> = ({
  tool,
  onClose,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
  allTools,
  onSelectAlternative,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  if (!tool) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + `?tool=${tool.id}`);
    setCopiedLink(true);
    onToast(`Copied share link for ${tool.name}`);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const alternativeTools = tool.alternatives
    .map((altId) => allTools.find((t) => t.id === altId))
    .filter(Boolean) as ToolItem[];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div
        className="fixed inset-y-0 right-0 flex max-w-full pl-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-screen max-w-xl border-l border-[#DDD6C9] bg-[#FAF6F0] p-6 shadow-2xl overflow-y-auto">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[#DDD6C9] pb-5">
            <div className="flex items-start gap-3.5">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-white shadow-sm"
                style={{ backgroundColor: tool.color }}
              >
                {tool.initials}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif font-serif-heading text-xl font-bold text-[#12100E]">
                    {tool.name}
                  </span>
                  {tool.tag && (
                    <span className="rounded-full bg-emerald-100 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                      {tool.tag}
                    </span>
                  )}
                  <span className="font-mono text-xs text-[#8C8275]">
                    Rank #{tool.rank}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-2 text-xs text-[#665E55]">
                  <span>{tool.category}</span>
                  <span>•</span>
                  <span>{tool.provider}</span>
                  <span>•</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.2 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                    {tool.badgeType}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-[#8C8275] hover:bg-[#EAE4D9] hover:text-[#12100E]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Action Ribbon */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-[#12100E] px-4 py-2 text-xs font-semibold text-[#F5F0E8] shadow-xs hover:bg-stone-800"
            >
              <span>Visit Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onToggleSave(tool.id)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                isSaved
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : 'border-[#DDD6C9] bg-white text-[#12100E] hover:bg-[#EFEAE1]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-rose-500' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(tool.id)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                isCompared
                  ? 'border-[#12100E] bg-[#12100E] text-white'
                  : 'border-[#DDD6C9] bg-white text-[#12100E] hover:bg-[#EFEAE1]'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 rounded-full border border-[#DDD6C9] bg-white px-3 py-2 text-xs font-medium text-[#665E55] hover:bg-[#EFEAE1] hover:text-[#12100E]"
            >
              {copiedLink ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Share'}</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-5 grid grid-cols-4 gap-2 rounded-xl border border-[#DDD6C9] bg-white p-3 text-center text-xs">
            <div>
              <div className="text-[10px] text-[#8C8275] uppercase">Rating</div>
              <div className="mt-0.5 font-bold text-[#12100E]">★ {tool.rating}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#8C8275] uppercase">Saves</div>
              <div className="mt-0.5 font-bold text-[#12100E]">♡ {tool.saves.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#8C8275] uppercase">Pricing</div>
              <div className="mt-0.5 font-bold text-[#12100E]">{tool.pricingText}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#8C8275] uppercase">API</div>
              <div className="mt-0.5 font-bold text-[#12100E]">{tool.hasApi ? 'Yes' : 'No'}</div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mt-6 flex border-b border-[#DDD6C9] gap-2 overflow-x-auto text-xs font-semibold">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'pricing', label: 'Pricing' },
              { id: 'specs', label: 'Models & Specs' },
              { id: 'benchmarks', label: 'Benchmarks' },
              { id: 'pros-cons', label: 'Strengths' },
              { id: 'alternatives', label: 'Alternatives' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as DrawerTab)}
                className={`pb-2 transition-all border-b-2 shrink-0 ${
                  activeTab === tab.id
                    ? 'border-[#12100E] text-[#12100E]'
                    : 'border-transparent text-[#8C8275] hover:text-[#12100E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-5">
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider">
                    Why founders use this
                  </h4>
                  <div className="mt-1.5 rounded-lg bg-[#FAF4E6] border border-[#E8DCBF] p-3 text-xs font-medium text-[#7C5E10]">
                    {tool.reason}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider">
                    Description
                  </h4>
                  <p className="mt-1 text-xs text-[#665E55] leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider">
                    Core Capabilities
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {tool.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#12100E]">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider">
                    Platforms
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {tool.platforms.map((p) => (
                      <span
                        key={p}
                        className="rounded-md border border-[#DDD6C9] bg-white px-2.5 py-1 text-[11px] font-medium text-[#12100E]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-[#DDD6C9] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#12100E]">
                        Plan Model: {tool.pricingType}
                      </span>
                      <div className="mt-0.5 text-xs text-[#665E55]">
                        Standard monthly starting rate
                      </div>
                    </div>
                    <span className="font-mono text-base font-bold text-[#12100E]">
                      {tool.pricingText}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#665E55] space-y-2 leading-relaxed">
                  <p>
                    • <strong>Estimated founder cost:</strong> ~${tool.monthlyCost}/month.
                  </p>
                  <p>
                    • <strong>Free allowances:</strong> {tool.pricingType === 'Freemium' ? 'Provides daily or monthly free generations/credits.' : tool.pricingType === 'Open Source' ? 'Completely free to self-host with API costs only.' : 'Requires active paid subscription.'}
                  </p>
                  <p>
                    • <strong>API Access:</strong> {tool.hasApi ? 'Commercial REST & WebSocket APIs available with pay-per-token/minute billing.' : 'Closed interface without official developer API.'}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-[#DDD6C9] bg-white p-4 space-y-3">
                  <div>
                    <span className="text-[10px] text-[#8C8275] uppercase">Underlying Models</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {tool.models.map((m) => (
                        <span key={m} className="rounded-md bg-[#F5F0E8] px-2 py-1 text-xs font-mono font-medium text-[#12100E]">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {tool.contextWindow && (
                    <div className="border-t border-[#EFEAE1] pt-3">
                      <span className="text-[10px] text-[#8C8275] uppercase">Context / Window Capacity</span>
                      <div className="mt-0.5 text-xs font-semibold text-[#12100E]">
                        {tool.contextWindow}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'benchmarks' && (
              <div className="space-y-3">
                <p className="text-xs text-[#665E55]">
                  Rigorous benchmark scores evaluated against industry standards:
                </p>
                <div className="space-y-3 rounded-xl border border-[#DDD6C9] bg-white p-4">
                  {tool.benchmarks.map((bench) => (
                    <div key={bench.name}>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#12100E]">{bench.name}</span>
                        <span className="font-mono text-[#665E55]">{bench.score}/{bench.maxScore}</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE1]">
                        <div
                          className="h-full rounded-full bg-[#12100E]"
                          style={{ width: `${(bench.score / bench.maxScore) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'pros-cons' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-600" />
                    Key Strengths
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {tool.strengths.map((str, i) => (
                      <li key={i} className="text-xs text-emerald-950 leading-relaxed">
                        • {str}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    Trade-offs
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {tool.cons.map((con, i) => (
                      <li key={i} className="text-xs text-amber-950 leading-relaxed">
                        • {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'alternatives' && (
              <div className="space-y-2">
                <p className="text-xs text-[#665E55] mb-2">
                  Top verified alternatives founders compare against:
                </p>
                {alternativeTools.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => onSelectAlternative(alt)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-[#DDD6C9] bg-white p-3 transition-all hover:bg-[#EFEAE1]"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                        style={{ backgroundColor: alt.color }}
                      >
                        {alt.initials}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#12100E]">{alt.name}</div>
                        <div className="text-[11px] text-[#665E55]">
                          {alt.category} • {alt.pricingText}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-[#12100E]">
                      ★ {alt.rating}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

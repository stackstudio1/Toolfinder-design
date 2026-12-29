import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Info,
  Check,
  X,
  Layers,
  Sparkles,
  Zap,
  Star,
  CheckSquare,
  AlertTriangle,
  Gift,
  CreditCard,
  FileText,
  Clock,
  Shield,
} from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import {
  getQuickDetailsForTool,
  ModelVersionDetail,
} from '../../data/quickDetailsData';

interface ReferenceQuickDetailsProps {
  tools: ToolItem[];
  onToast: (msg: string) => void;
}

export const ReferenceQuickDetails: React.FC<ReferenceQuickDetailsProps> = ({
  tools,
  onToast,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedToolId, setSelectedToolId] = useState<string>(tools[0]?.id || '');
  const [selectedVersionId, setSelectedVersionId] = useState<string>('');

  const activeTool = tools.find((t) => t.id === selectedToolId) || tools[0];
  const toolData = activeTool ? getQuickDetailsForTool(activeTool) : null;

  // Active version within selected tool
  const currentVersion: ModelVersionDetail | null = toolData
    ? toolData.versions.find((v) => v.id === selectedVersionId) || toolData.versions[0]
    : null;

  if (!toolData || !activeTool) return null;

  const handleCtaClick = (planName: string) => {
    onToast(`Redirecting to ${activeTool.name} ${planName} plan...`);
    window.open(activeTool.websiteUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-2xl border border-[#DDD6C9] bg-white shadow-xs overflow-hidden transition-all duration-200">
      {/* Collapsible Header: Quick Details ⓘ */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between border-b border-[#DDD6C9] bg-[#FAF6F0]/60 px-6 py-4 text-left font-serif font-serif-heading text-lg font-bold text-[#12100E] hover:bg-[#FAF6F0] transition-colors"
      >
        <div className="flex items-center gap-2">
          <span>Quick Details</span>
          <Info className="h-4 w-4 text-[#8C8275]" />
        </div>
        <div className="flex items-center gap-2 text-xs font-sans text-[#8C8275]">
          <span>{isOpen ? 'Collapse' : 'Expand'}</span>
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-6 space-y-8">
          {/* Horizontal Tool Selector Buttons (Exact Match to Reference Screenshot) */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 border-b border-[#EFEAE1]">
            {tools.map((tool) => {
              const details = getQuickDetailsForTool(tool);
              const isSelected = activeTool.id === tool.id;

              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    setSelectedToolId(tool.id);
                    setSelectedVersionId('');
                  }}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all shrink-0 ${
                    isSelected
                      ? 'border-2 border-[#12100E] bg-white text-[#12100E] shadow-xs'
                      : 'border border-[#DDD6C9] bg-[#FAF6F0] text-[#665E55] hover:bg-white hover:text-[#12100E]'
                  }`}
                >
                  <div
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-2xs"
                    style={{ backgroundColor: tool.color }}
                  >
                    {tool.initials}
                  </div>
                  <span>{details.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Tool Identity Card */}
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-white shadow-xs"
              style={{ backgroundColor: activeTool.color }}
            >
              {activeTool.initials}
            </div>
            <div>
              <h2 className="font-serif font-serif-heading text-xl font-bold text-[#12100E]">
                {toolData.name}
              </h2>
              <div className="text-xs text-[#665E55] mt-0.5">
                {toolData.tagline}
              </div>
            </div>
          </div>

          {/* 1. VERSIONS / MODELS (Exact Match to Reference Screenshot) */}
          <div className="space-y-4">
            <h3 className="font-serif font-serif-heading text-sm font-bold text-[#12100E]">
              1. Versions / Models
            </h3>

            {/* Version Pills Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {toolData.versions.map((ver) => {
                const isActive = (currentVersion?.id || toolData.versions[0].id) === ver.id;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    onClick={() => setSelectedVersionId(ver.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-mono font-semibold transition-all shrink-0 ${
                      isActive
                        ? 'border-2 border-[#1E293B] bg-[#1E293B] text-white shadow-xs'
                        : 'border border-[#DDD6C9] bg-white text-[#665E55] hover:border-[#12100E] hover:text-[#12100E]'
                    }`}
                  >
                    {ver.name}
                  </button>
                );
              })}
            </div>

            {/* Model Details Box */}
            {currentVersion && (
              <div className="rounded-2xl border border-[#DDD6C9] bg-[#FAF6F0]/40 p-5">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left Column: Version Description & Badges (col-span-7) */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white shadow-2xs"
                        style={{ backgroundColor: activeTool.color }}
                      >
                        {activeTool.initials}
                      </div>
                      <span className="font-serif font-serif-heading text-base font-bold text-[#12100E]">
                        {currentVersion.name}
                      </span>
                      {currentVersion.badge && (
                        <span className="rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.2 text-[9px] font-bold text-emerald-800">
                          {currentVersion.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[#665E55] leading-relaxed">
                      {currentVersion.description}
                    </p>

                    {/* Capability Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {currentVersion.capabilities.map((cap, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#DDD6C9] bg-white px-2.5 py-1 text-[11px] font-medium text-[#12100E] shadow-2xs"
                        >
                          <FileText className="h-3 w-3 text-[#8C8275]" />
                          <span>{cap}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Specifications Panel (col-span-5) */}
                  <div className="lg:col-span-5 rounded-xl border border-[#DDD6C9] bg-white p-4 text-xs space-y-2 shadow-2xs">
                    <div className="flex justify-between items-start border-b border-[#EFEAE1] pb-2">
                      <span className="text-[#8C8275] font-medium">Context window</span>
                      <span className="font-mono font-semibold text-[#12100E] text-right">
                        {currentVersion.contextWindow}
                      </span>
                    </div>

                    <div className="flex justify-between items-start border-b border-[#EFEAE1] pb-2">
                      <span className="text-[#8C8275] font-medium">Max output</span>
                      <span className="font-mono font-semibold text-[#12100E] text-right">
                        {currentVersion.maxOutput}
                      </span>
                    </div>

                    <div className="flex justify-between items-start border-b border-[#EFEAE1] pb-2">
                      <span className="text-[#8C8275] font-medium">Modalities</span>
                      <span className="font-medium text-[#12100E] text-right">
                        {currentVersion.modalities}
                      </span>
                    </div>

                    <div className="flex justify-between items-start pt-0.5">
                      <span className="text-[#8C8275] font-medium shrink-0 mr-2">Best for</span>
                      <span className="text-[#12100E] text-right text-[11px] leading-tight">
                        {currentVersion.bestFor}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. FREE PLAN (Exact Match to Reference Screenshot) */}
          <div className="space-y-3">
            <div>
              <h3 className="font-serif font-serif-heading text-sm font-bold text-[#12100E]">
                2. Free Plan
              </h3>
              <p className="text-xs text-[#8C8275]">What you get with the free plan</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Left Box: Free Title, Price, Feature Checklist */}
              <div className="rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#EFEAE1] pb-3">
                  <div className="flex items-center gap-2">
                    <Gift className="h-4 w-4 text-emerald-600" />
                    <span className="font-bold text-sm text-[#12100E]">
                      {toolData.freePlan.title}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#12100E]">
                    {toolData.freePlan.price}
                  </span>
                </div>

                <ul className="space-y-2">
                  {toolData.freePlan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      {feat.supported ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={
                          feat.supported ? 'text-[#12100E]' : 'text-[#8C8275]'
                        }
                      >
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Box: Usage Limits Table */}
              <div className="rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-2xs space-y-3 text-xs">
                <div className="font-bold text-xs uppercase tracking-wider text-[#8C8275] border-b border-[#EFEAE1] pb-2">
                  Usage &amp; Policy Boundaries
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#EFEAE1]">
                  <span className="text-[#8C8275]">Usage limits</span>
                  <span className="font-mono font-semibold text-[#12100E]">
                    {toolData.freePlan.usageLimits}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#EFEAE1]">
                  <span className="text-[#8C8275]">Card required</span>
                  <span className="font-semibold text-[#12100E]">
                    {toolData.freePlan.cardRequired}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-[#8C8275]">Included models</span>
                  <span className="font-mono text-[#12100E]">
                    {toolData.freePlan.includedModels}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. PAID PLANS (Exact Match to Reference Screenshot) */}
          <div className="space-y-3">
            <div>
              <h3 className="font-serif font-serif-heading text-sm font-bold text-[#12100E]">
                3. Paid Plans
              </h3>
              <p className="text-xs text-[#8C8275]">
                Full access with more usage and features
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {toolData.paidPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="relative flex flex-col justify-between rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-2xs space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#12100E]">
                        {plan.name}
                      </span>
                      {plan.popular && (
                        <span className="rounded-full bg-blue-100 border border-blue-300 px-2.5 py-0.5 text-[9px] font-bold text-blue-800">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="font-mono text-xl font-bold text-[#12100E] mt-1">
                      {plan.price}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-[#EFEAE1] pt-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#12100E]">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCtaClick(plan.name)}
                    className="w-full rounded-xl bg-[#1E293B] py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-slate-900 transition-colors"
                  >
                    {plan.ctaText}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 4. INTELLIGENCE / WORK (Exact Match to Reference Screenshot: 5 Metric Cards) */}
          <div className="space-y-3">
            <div>
              <h3 className="font-serif font-serif-heading text-sm font-bold text-[#12100E]">
                4. Intelligence / Work
              </h3>
              <p className="text-xs text-[#8C8275]">
                How {toolData.name} performs in real-world tasks
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {/* Metric 1: Reasoning & Problem Solving */}
              <div className="rounded-xl border border-[#DDD6C9] bg-white p-3.5 shadow-2xs space-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{toolData.intelligence.reasoning.title}</span>
                  </div>
                  <div className="font-bold text-sm text-emerald-700 mt-1">
                    {toolData.intelligence.reasoning.rating}
                  </div>
                </div>
                <p className="text-[11px] text-[#665E55] leading-tight">
                  {toolData.intelligence.reasoning.desc}
                </p>
              </div>

              {/* Metric 2: Speed */}
              <div className="rounded-xl border border-[#DDD6C9] bg-white p-3.5 shadow-2xs space-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                    <Zap className="h-3.5 w-3.5 text-blue-600" />
                    <span>{toolData.intelligence.speed.title}</span>
                  </div>
                  <div className="font-bold text-sm text-blue-700 mt-1">
                    {toolData.intelligence.speed.rating}
                  </div>
                </div>
                <p className="text-[11px] text-[#665E55] leading-tight">
                  {toolData.intelligence.speed.desc}
                </p>
              </div>

              {/* Metric 3: Output Quality */}
              <div className="rounded-xl border border-[#DDD6C9] bg-white p-3.5 shadow-2xs space-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                    <Star className="h-3.5 w-3.5 text-blue-600" />
                    <span>{toolData.intelligence.quality.title}</span>
                  </div>
                  <div className="font-bold text-sm text-blue-700 mt-1">
                    {toolData.intelligence.quality.rating}
                  </div>
                </div>
                <p className="text-[11px] text-[#665E55] leading-tight">
                  {toolData.intelligence.quality.desc}
                </p>
              </div>

              {/* Metric 4: Best for */}
              <div className="rounded-xl border border-[#DDD6C9] bg-white p-3.5 shadow-2xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                  <CheckSquare className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Best for</span>
                </div>
                <ul className="space-y-1 pt-1">
                  {toolData.intelligence.bestForList.map((item, i) => (
                    <li key={i} className="flex items-center gap-1.5 text-[11px] text-[#12100E]">
                      <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metric 5: Limitations */}
              <div className="rounded-xl border border-[#DDD6C9] bg-white p-3.5 shadow-2xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Limitations</span>
                </div>
                <ul className="space-y-1 pt-1">
                  {toolData.intelligence.limitationsList.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[11px] text-[#665E55]">
                      <span className="text-amber-600 font-bold">•</span>
                      <span className="leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

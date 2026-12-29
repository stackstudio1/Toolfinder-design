import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check, X, Layers, ShieldCheck } from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import { ComparisonProfile } from '../../data/comparisonData';

interface ManualPricingProps {
  tools: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
}

export const ManualPricing: React.FC<ManualPricingProps> = ({
  tools,
  profiles,
}) => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [isQuickDetailsOpen, setIsQuickDetailsOpen] = useState(true);
  const [activeToolId, setActiveToolId] = useState<string>(tools[0]?.id || '');

  const activeTool = tools.find((t) => t.id === activeToolId) || tools[0];
  const activeProfile = activeTool ? profiles[activeTool.id] : null;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 1. PRICING CONTROLS & TABLE */}
      <div className="rounded-2xl border border-[#DDD6C9] bg-white p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#EFEAE1] pb-4">
          <div>
            <h3 className="text-base font-bold text-[#12100E]">
              Structured Pricing Matrix
            </h3>
            <p className="text-xs text-[#665E55]">
              Dynamic breakdown of subscription tiers, API token costs, and usage allowances
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Billing period toggle */}
            <div className="inline-flex rounded-full border border-[#DDD6C9] bg-[#FAF6F0] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setBillingPeriod('monthly')}
                className={`rounded-full px-3 py-1 transition-all ${
                  billingPeriod === 'monthly'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingPeriod('yearly')}
                className={`rounded-full px-3 py-1 transition-all ${
                  billingPeriod === 'yearly'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                Yearly
              </button>
            </div>

            {/* Currency */}
            <div className="rounded-lg border border-[#DDD6C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#12100E]">
              USD ($)
            </div>
          </div>
        </div>

        {/* Pricing Rows Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#DDD6C9] bg-[#FAF6F0]">
                <th className="p-3.5 font-bold text-[#8C8275] uppercase text-[11px] w-48">
                  Pricing Tier
                </th>
                {tools.map((t) => (
                  <th key={t.id} className="p-3.5 min-w-[180px]">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-2xs"
                        style={{ backgroundColor: t.color }}
                      >
                        {t.initials}
                      </div>
                      <span className="font-bold text-[#12100E] text-sm">{t.name}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE1]">
              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Pricing Type
                </td>
                {tools.map((t) => (
                  <td key={t.id} className="p-3.5 text-[#12100E] font-medium">
                    {t.pricingType}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Free Plan / Trial
                </td>
                {tools.map((t) => {
                  const free = profiles[t.id]?.pricing.freePlan.value;
                  return (
                    <td key={t.id} className="p-3.5 text-[#12100E]">
                      {free?.exists ? (
                        <div>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <Check className="h-3.5 w-3.5" /> Available
                          </span>
                          <div className="text-[10px] text-[#665E55] mt-0.5">
                            {free.limits}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#8C8275]">Not available</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Entry / Standard Plan
                </td>
                {tools.map((t) => {
                  const plans = profiles[t.id]?.pricing.plans || [];
                  const entryPlan = plans[0];
                  if (!entryPlan) {
                    return <td key={t.id} className="p-3.5 text-[#8C8275]">Not available</td>;
                  }
                  const price =
                    billingPeriod === 'monthly'
                      ? `$${entryPlan.monthlyPrice}/mo`
                      : `$${Math.round(entryPlan.yearlyPrice / 12)}/mo (billed yearly)`;

                  return (
                    <td key={t.id} className="p-3.5 text-[#12100E]">
                      <div className="font-bold font-mono text-sm">{price}</div>
                      <div className="text-[10px] text-[#665E55]">{entryPlan.name}</div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Pro / High-Tier Plan
                </td>
                {tools.map((t) => {
                  const plans = profiles[t.id]?.pricing.plans || [];
                  const proPlan = plans.length > 1 ? plans[1] : plans[0];
                  if (!proPlan) {
                    return <td key={t.id} className="p-3.5 text-[#8C8275]">Not available</td>;
                  }
                  const price =
                    billingPeriod === 'monthly'
                      ? `$${proPlan.monthlyPrice}/mo`
                      : `$${Math.round(proPlan.yearlyPrice / 12)}/mo`;

                  return (
                    <td key={t.id} className="p-3.5 text-[#12100E]">
                      <div className="font-bold font-mono text-sm">{price}</div>
                      <div className="text-[10px] text-[#665E55]">{proPlan.name}</div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Team / Business Plan
                </td>
                {tools.map((t) => {
                  const plans = profiles[t.id]?.pricing.plans || [];
                  const teamPlan = plans.find((p) => p.name.toLowerCase().includes('team') || p.name.toLowerCase().includes('business'));
                  if (!teamPlan) {
                    return <td key={t.id} className="p-3.5 text-[#8C8275]">Custom or N/A</td>;
                  }
                  return (
                    <td key={t.id} className="p-3.5 text-[#12100E]">
                      <div className="font-bold font-mono text-sm">
                        ${teamPlan.monthlyPrice}/mo per seat
                      </div>
                      <div className="text-[10px] text-[#665E55]">{teamPlan.name}</div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-[#12100E] bg-[#FAF6F0]/40">
                  Developer API Pricing
                </td>
                {tools.map((t) => {
                  const api = profiles[t.id]?.pricing.apiPricing;
                  return (
                    <td key={t.id} className="p-3.5 text-[#12100E]">
                      {api?.value.available ? (
                        <div>
                          <div className="font-semibold text-emerald-700">Available</div>
                          <div className="text-[10px] text-[#665E55] mt-0.5">
                            {api.value.details}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#8C8275]">No public API</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. QUICK DETAILS ACCORDION WITH HORIZONTAL TOOL SELECTOR */}
      <div className="rounded-2xl border border-[#DDD6C9] bg-white overflow-hidden shadow-2xs">
        <button
          type="button"
          onClick={() => setIsQuickDetailsOpen(!isQuickDetailsOpen)}
          className="flex w-full items-center justify-between bg-[#FAF6F0] p-4 text-left font-bold text-[#12100E] hover:bg-[#F5F0E8] transition-colors"
        >
          <div className="flex items-center gap-2">
            {isQuickDetailsOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <span className="text-sm">Quick Details &amp; Version Specifications</span>
          </div>
          <span className="text-xs text-[#8C8275]">
            {isQuickDetailsOpen ? 'Click to collapse' : 'Click to expand deep dive'}
          </span>
        </button>

        {isQuickDetailsOpen && activeProfile && activeTool && (
          <div className="p-6 space-y-6">
            {/* Horizontal Tool Selector at Top */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-[#EFEAE1] pb-3">
              <span className="text-xs font-bold text-[#8C8275] uppercase mr-2">
                Inspect Tool:
              </span>
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveToolId(tool.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeToolId === tool.id
                      ? 'bg-[#12100E] text-white shadow-xs'
                      : 'border border-[#DDD6C9] bg-[#FAF6F0] text-[#12100E] hover:bg-white'
                  }`}
                >
                  <div
                    className="flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white"
                    style={{ backgroundColor: tool.color }}
                  >
                    {tool.initials}
                  </div>
                  <span>{tool.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Tool Details Section */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Left Column: Versions & Models */}
              <div className="rounded-xl border border-[#DDD6C9] bg-[#FAF6F0]/50 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#8C8275]" />
                    Versions / Models ({activeProfile.models.length})
                  </h4>
                  <span className="text-[10px] text-[#8C8275]">
                    Verified Architecture
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeProfile.models.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-lg border border-[#DDD6C9] bg-white p-3 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#12100E]">{m.name}</span>
                        <span className="rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 text-[9px] font-bold text-emerald-800">
                          {m.version}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#665E55]">
                        <strong>Context Window:</strong> {m.contextWindow}
                      </div>
                      <div className="text-[11px] text-[#665E55]">
                        <strong>Best for:</strong> {m.bestFor}
                      </div>
                      <div className="flex items-center gap-4 text-[10px] font-mono text-[#8C8275] pt-1 border-t border-[#EFEAE1]">
                        <span>Speed: {m.speed}/100</span>
                        <span>Quality: {m.quality}/100</span>
                        <span>Reasoning: {m.reasoning}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Plans & Intelligence Specs */}
              <div className="space-y-4">
                {/* Free Plan */}
                <div className="rounded-xl border border-[#DDD6C9] bg-white p-4">
                  <span className="text-xs font-bold text-[#12100E] uppercase tracking-wider block mb-1">
                    Free Plan Breakdown
                  </span>
                  <p className="text-xs text-[#665E55]">
                    {activeProfile.pricing.freePlan.value.description}
                  </p>
                  <div className="mt-2 text-[11px] font-medium text-emerald-700">
                    Limits: {activeProfile.pricing.freePlan.value.limits}
                  </div>
                </div>

                {/* Paid Plans */}
                <div className="rounded-xl border border-[#DDD6C9] bg-white p-4 space-y-2">
                  <span className="text-xs font-bold text-[#12100E] uppercase tracking-wider block">
                    Paid Plans Breakdown
                  </span>
                  {activeProfile.pricing.plans.map((p) => (
                    <div key={p.id} className="border-t border-[#EFEAE1] pt-2 text-xs">
                      <div className="flex justify-between font-semibold text-[#12100E]">
                        <span>{p.name}</span>
                        <span className="font-mono">${p.monthlyPrice}/mo</span>
                      </div>
                      <p className="text-[11px] text-[#665E55] mt-0.5">{p.limits}</p>
                    </div>
                  ))}
                </div>

                {/* Intelligence & Data Governance */}
                <div className="rounded-xl border border-[#DDD6C9] bg-white p-4 text-xs space-y-2">
                  <span className="font-bold text-[#12100E] uppercase tracking-wider block">
                    Data Governance &amp; API
                  </span>
                  <div className="flex justify-between">
                    <span className="text-[#8C8275]">Trains on User Data:</span>
                    <span className="font-semibold text-emerald-700">
                      {activeProfile.privacy.trainsOnUserData.value ? 'Yes' : 'No (Strict Privacy)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8C8275]">SOC2 Type II:</span>
                    <span className="font-semibold text-[#12100E]">
                      {activeProfile.security.soc2Certified.value ? 'Certified' : 'Not Certified'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8C8275]">API Rate Limits:</span>
                    <span className="font-mono text-[#12100E]">
                      {activeProfile.api.rateLimits}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Info, Check, ChevronDown, Sparkles } from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import { getQuickDetailsForTool } from '../../data/quickDetailsData';

interface ReferencePricingTableProps {
  tools: ToolItem[];
  onToggleCompareMode?: () => void;
  isAiModeActive?: boolean;
}

export const ReferencePricingTable: React.FC<ReferencePricingTableProps> = ({
  tools,
  onToggleCompareMode,
  isAiModeActive = false,
}) => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="space-y-4">
      {/* 1. Header & Top Controls (Exact Match to Reference Image) */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-serif font-serif-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#12100E]">
            Pricing Comparison
          </h1>
          <p className="mt-1 text-xs text-[#665E55]">
            Compare plans, starting prices, usage costs and value across the selected tools.
          </p>
        </div>

        {/* Right Controls: [Monthly | Yearly] [USD ▼] [5 tools • $/month] [AI Toggle] */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex rounded-full border border-[#DDD6C9] bg-white p-0.5 text-xs font-semibold shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingPeriod('monthly')}
              className={`rounded-full px-3.5 py-1 transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-[#1E293B] text-white shadow-xs'
                  : 'text-[#665E55] hover:text-[#12100E]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod('yearly')}
              className={`rounded-full px-3.5 py-1 transition-all ${
                billingPeriod === 'yearly'
                  ? 'bg-[#1E293B] text-white shadow-xs'
                  : 'text-[#665E55] hover:text-[#12100E]'
              }`}
            >
              Yearly
            </button>
          </div>

          {/* Currency Dropdown */}
          <div className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#12100E] shadow-2xs">
            <span>USD</span>
            <ChevronDown className="h-3 w-3 text-[#8C8275]" />
          </div>

          {/* Tools count & metric unit */}
          <div className="rounded-full border border-[#DDD6C9] bg-[#FAF6F0] px-3 py-1 text-xs font-mono font-medium text-[#665E55]">
            {tools.length} tools • $/month
          </div>

          {/* AI Comparison Mode pill toggle */}
          {onToggleCompareMode && (
            <button
              type="button"
              onClick={onToggleCompareMode}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                isAiModeActive
                  ? 'bg-[#12100E] text-white border-[#12100E]'
                  : 'border-[#DDD6C9] bg-white text-[#12100E] hover:bg-[#FAF6F0]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{isAiModeActive ? 'Back to Table' : 'AI Analysis'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Main Pricing Comparison Table (Exact Match to Reference Screenshot) */}
      <div className="overflow-x-auto rounded-2xl border border-[#DDD6C9] bg-white shadow-xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#DDD6C9] bg-[#FAF6F0]/50">
              <th className="p-4 font-bold text-[#665E55] text-xs w-48 border-r border-[#DDD6C9] bg-[#FAF6F0]/80">
                Pricing Factor
              </th>
              {tools.map((t) => {
                const details = getQuickDetailsForTool(t);
                const isBestValue = details.entryPlanSummary.isBestValue;

                return (
                  <th key={t.id} className="p-4 min-w-[190px] border-r border-[#EFEAE1] last:border-r-0">
                    <div className="flex flex-col items-start gap-1">
                      {isBestValue && (
                        <span className="mb-0.5 inline-block rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.2 text-[9px] font-bold text-emerald-800">
                          Best Value
                        </span>
                      )}
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-2xs"
                          style={{ backgroundColor: t.color }}
                        >
                          {t.initials}
                        </div>
                        <span className="text-sm font-bold text-[#12100E]">
                          {details.name}
                        </span>
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EFEAE1]">
            {/* ROW 1: Pricing Type ⓘ */}
            <tr className="hover:bg-slate-50/40 transition-colors">
              <td className="p-4 font-semibold text-[#12100E] border-r border-[#DDD6C9] bg-[#FAF6F0]/40 flex items-center gap-1.5">
                <span>Pricing Type</span>
                <Info className="h-3.5 w-3.5 text-[#8C8275]" />
              </td>
              {tools.map((t) => {
                const details = getQuickDetailsForTool(t);
                return (
                  <td key={t.id} className="p-4 text-[#12100E] font-medium border-r border-[#EFEAE1] last:border-r-0">
                    {details.pricingType}
                  </td>
                );
              })}
            </tr>

            {/* ROW 2: Free Plan ⓘ */}
            <tr className="hover:bg-slate-50/40 transition-colors">
              <td className="p-4 font-semibold text-[#12100E] border-r border-[#DDD6C9] bg-[#FAF6F0]/40">
                <div className="flex items-center gap-1.5">
                  <span>Free Plan</span>
                  <Info className="h-3.5 w-3.5 text-[#8C8275]" />
                </div>
              </td>
              {tools.map((t) => {
                const details = getQuickDetailsForTool(t);
                return (
                  <td key={t.id} className="p-4 text-[#12100E] border-r border-[#EFEAE1] last:border-r-0">
                    <div className="flex items-center gap-1 font-bold text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                      <span>Yes</span>
                    </div>
                    <div className="font-semibold text-xs text-[#12100E] mt-0.5">
                      {details.freePlanSummary.price}
                    </div>
                    <div className="text-[11px] text-[#8C8275] mt-0.5">
                      {details.freePlanSummary.note}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 3: Basic / Entry Plan ⓘ */}
            <tr className="hover:bg-slate-50/40 transition-colors">
              <td className="p-4 font-semibold text-[#12100E] border-r border-[#DDD6C9] bg-[#FAF6F0]/40">
                <div className="flex items-center gap-1.5">
                  <span>Basic / Entry Plan</span>
                  <Info className="h-3.5 w-3.5 text-[#8C8275]" />
                </div>
              </td>
              {tools.map((t) => {
                const details = getQuickDetailsForTool(t);
                const isBestValue = details.entryPlanSummary.isBestValue;
                const price =
                  billingPeriod === 'monthly'
                    ? details.entryPlanSummary.price
                    : details.entryPlanSummary.price.replace('$20', '$16').replace('$19.99', '$15.99').replace('$10', '$8');

                return (
                  <td key={t.id} className="p-4 text-[#12100E] border-r border-[#EFEAE1] last:border-r-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold font-mono text-sm text-[#12100E]">
                        {price}
                      </span>
                      {isBestValue && (
                        <span className="rounded bg-emerald-100 border border-emerald-300 px-1.5 py-0.2 text-[9px] font-bold text-emerald-800">
                          BEST VALUE
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#8C8275] mt-0.5">
                      {details.entryPlanSummary.note}
                    </div>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

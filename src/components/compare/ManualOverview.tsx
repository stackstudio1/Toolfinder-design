import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy,
  Check,
  ChevronDown,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
  Award,
  AlertCircle,
  Users,
} from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import {
  ComparisonProfile,
  COMPARISON_FACTORS,
} from '../../data/comparisonData';
import { calculateQuickTakeaways, QuickTakeawayCard } from '../../services/compareEngine';
import { VisualComparisonChart } from './VisualComparisonChart';
import { ObjectiveComparisonTable } from './ObjectiveComparisonTable';

const DEFAULT_FACTORS = ['rating', 'performance', 'pricing', 'features', 'privacy', 'bestFor'];

interface ManualOverviewProps {
  tools: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
  selectedFactorKeys: string[];
  onToggleFactor: (key: string) => void;
  onSetFactors?: (keys: string[]) => void;
  onSelectTool: (tool: ToolItem) => void;
}

export const ManualOverview: React.FC<ManualOverviewProps> = ({
  tools,
  profiles,
  selectedFactorKeys,
  onToggleFactor,
  onSetFactors,
  onSelectTool,
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'box' | 'visual'>('box');
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close popover on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        isPopoverOpen &&
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setIsPopoverOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPopoverOpen(false);
      }
    };

    if (isPopoverOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isPopoverOpen]);

  // Compute takeaways objectively: only for selected factors (up to 6)
  const takeaways: QuickTakeawayCard[] = calculateQuickTakeaways(
    tools,
    profiles,
    selectedFactorKeys
  );

  const handleResetDefaults = () => {
    if (onSetFactors) {
      onSetFactors(DEFAULT_FACTORS);
    } else {
      DEFAULT_FACTORS.forEach((key) => {
        if (!selectedFactorKeys.includes(key)) onToggleFactor(key);
      });
      selectedFactorKeys.forEach((key) => {
        if (!DEFAULT_FACTORS.includes(key)) onToggleFactor(key);
      });
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* 1. QUICK TAKEAWAYS SECTION */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif font-serif-heading text-lg sm:text-xl font-bold tracking-tight text-[#12100E]">
                Quick Takeaways
              </h2>
              <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-500/20">
                {takeaways.length} Key Winners
              </span>
            </div>
            <p className="text-xs text-[#665E55] mt-0.5">
              Verified metric leaders derived directly from data • One winner per selected factor
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap self-start sm:self-auto">
            {/* Box / Visual Switcher */}
            <div className="flex items-center gap-1 rounded-xl border border-[#DDD6C9] bg-[#FAF6F0] p-1 text-xs font-semibold shadow-2xs">
              <button
                type="button"
                onClick={() => setViewMode('box')}
                className={`rounded-lg px-3 py-1.5 transition-all ${
                  viewMode === 'box'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                Box
              </button>
              <button
                type="button"
                onClick={() => setViewMode('visual')}
                className={`rounded-lg px-3 py-1.5 transition-all ${
                  viewMode === 'visual'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                Visual
              </button>
            </div>

            {/* COMPACT FLOATING POPOVER TRIGGER */}
            <div className="relative">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsPopoverOpen((prev) => !prev)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-2xs transition-all ${
                  isPopoverOpen
                    ? 'border-[#12100E] bg-[#12100E] text-white shadow-sm'
                    : 'border-[#DDD6C9] bg-white text-[#12100E] hover:border-[#12100E] hover:bg-[#FAF6F0]'
                }`}
                aria-expanded={isPopoverOpen}
                aria-haspopup="dialog"
                aria-label="Analyse comparison by factors"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#8C8275]" />
                <span>Analyse By</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-mono font-bold border ${
                    isPopoverOpen
                      ? 'border-white/30 bg-white/20 text-white'
                      : 'border-[#EAE4D9] bg-[#FAF6F0] text-[#12100E]'
                  }`}
                >
                  {selectedFactorKeys.length}/6 selected
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isPopoverOpen ? 'rotate-180 text-white' : 'text-[#8C8275]'
                  }`}
                />
              </button>

              {/* FLOATING POPOVER */}
              {isPopoverOpen && (
                <div
                  ref={popoverRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Comparison factor selector"
                  className="absolute right-0 top-full mt-2 w-[480px] max-w-[94vw] rounded-2xl border border-[#DDD6C9] bg-white/95 backdrop-blur-md p-4 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150"
                  style={{ filter: 'drop-shadow(0 12px 28px rgba(18, 16, 14, 0.12))' }}
                >
                  {/* Popover Header */}
                  <div className="flex items-center justify-between border-b border-[#EFEAE1] pb-3">
                    <div>
                      <h4 className="text-xs font-bold text-[#12100E] uppercase tracking-wider">
                        Select Analysis Factors
                      </h4>
                      <p className="text-[11px] text-[#665E55]">
                        Choose up to 6 factors to highlight verified leaders
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 rounded-full ${
                          selectedFactorKeys.length === 6
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-[#FAF6F0] text-[#665E55] border border-[#DDD6C9]'
                        }`}
                      >
                        {selectedFactorKeys.length}/6 selected
                      </span>

                      <button
                        type="button"
                        onClick={() => setIsPopoverOpen(false)}
                        className="rounded-lg p-1 text-[#8C8275] hover:bg-[#FAF6F0] hover:text-[#12100E] transition-colors"
                        aria-label="Close factor selector"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* 25 Factors Responsive Grid */}
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {COMPARISON_FACTORS.map((factor) => {
                      const isSelected = selectedFactorKeys.includes(factor.key);
                      const isDisabled = !isSelected && selectedFactorKeys.length >= 6;

                      return (
                        <button
                          key={factor.id}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => onToggleFactor(factor.key)}
                          className={`group flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-left text-xs transition-all ${
                            isSelected
                              ? 'border-[#12100E] bg-[#12100E] text-white shadow-xs font-medium'
                              : isDisabled
                              ? 'border-[#EFEAE1] bg-[#FAF6F0]/50 text-[#B0A79B] cursor-not-allowed opacity-50'
                              : 'border-[#DDD6C9] bg-[#FAF6F0] text-[#12100E] hover:border-[#12100E] hover:bg-white cursor-pointer'
                          }`}
                          title={factor.description}
                        >
                          <span className="truncate">{factor.name}</span>
                          {isSelected ? (
                            <Check className="h-3 w-3 text-amber-300 shrink-0 ml-1.5" />
                          ) : (
                            <span
                              className={`h-1.5 w-1.5 rounded-full shrink-0 ml-1.5 ${
                                isDisabled ? 'bg-[#DDD6C9]' : 'bg-[#DDD6C9] group-hover:bg-[#8C8275]'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Popover Footer Controls */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#EFEAE1] pt-3 text-xs">
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="flex items-center gap-1.5 text-[11px] font-medium text-[#665E55] hover:text-[#12100E] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset to defaults</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPopoverOpen(false)}
                      className="rounded-lg bg-[#12100E] px-3.5 py-1 text-[11px] font-bold text-white hover:bg-black transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RESPONSIVE GRID (Box Mode) */}
        {viewMode === 'box' && (
          takeaways.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DDD6C9] bg-[#FAF6F0]/50 p-8 text-center">
              <AlertCircle className="mx-auto h-7 w-7 text-[#8C8275]" />
              <p className="mt-2 text-xs font-semibold text-[#12100E]">
                No factors selected.
              </p>
              <p className="text-[11px] text-[#665E55]">
                Use "Analyse By" to choose factors to display leader takeaways.
              </p>
              <button
                onClick={handleResetDefaults}
                className="mt-3 rounded-lg bg-[#12100E] px-3 py-1 text-xs font-semibold text-white hover:bg-black"
              >
                Reset to Defaults
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {takeaways.map((card, idx) => {
                const tool = tools.find((t) => t.id === card.leadingToolId) || tools[0];

                return (
                  <div
                    key={card.factorKey || idx}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-2xs hover:border-[#12100E]/40 hover:shadow-xs transition-all min-h-[175px]"
                  >
                    <div>
                      {/* Top Bar: Factor Label & Winner / Tie Indicator */}
                      <div className="flex items-center justify-between text-xs text-[#8C8275]">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-[#8C8275] truncate max-w-[170px]">
                          {card.badgeLabel || card.factorName}
                        </span>

                        {/* Winner / Tie / Insufficient Data Badges */}
                        {card.isTie ? (
                          <div className="flex items-center gap-1 text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 text-[10px] font-bold">
                            <Users className="h-3 w-3 text-amber-700" />
                            <span>Tie</span>
                          </div>
                        ) : card.insufficientData || !card.hasEnoughData ? (
                          <div className="flex items-center gap-1 text-[#8C8275] bg-[#FAF6F0] px-2 py-0.5 rounded-full border border-[#DDD6C9] text-[10px] font-semibold">
                            <span>Data Limited</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 text-[10px] font-semibold">
                            <Trophy className="h-3 w-3 text-amber-600" />
                            <span>Winner</span>
                          </div>
                        )}
                      </div>

                      {/* Winning Tool Info (or Tied Tools) */}
                      <div className="mt-3.5 flex items-center gap-2.5">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold text-white shadow-2xs shrink-0"
                          style={{ backgroundColor: tool.color }}
                        >
                          {tool.initials}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#12100E] truncate group-hover:text-black">
                            {card.isTie && card.tiedToolNames && card.tiedToolNames.length > 0
                              ? card.tiedToolNames.join(' & ')
                              : card.leadingToolName}
                          </h4>
                          <span className="text-[11px] text-[#665E55] truncate block">
                            {tool.category} • {tool.provider}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Winning Metric & Differentiator Line */}
                    <div className="mt-4 border-t border-[#EFEAE1] pt-3">
                      <div className="font-mono text-base font-extrabold text-[#12100E] tracking-tight">
                        {card.metricDisplay}
                      </div>
                      <div className="text-[11px] text-[#665E55] mt-0.5 line-clamp-2 leading-relaxed">
                        {card.subtext}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}
      </section>

      {/* 2. VISUAL COMPARISON SECTION OR 3. OBJECTIVE COMPARISON SNAPSHOT */}
      {viewMode === 'visual' ? (
        <section>
          <VisualComparisonChart tools={tools} profiles={profiles} />
        </section>
      ) : (
        <section>
          <ObjectiveComparisonTable
            tools={tools}
            profiles={profiles}
            onSelectTool={onSelectTool}
          />
        </section>
      )}
    </div>
  );
};

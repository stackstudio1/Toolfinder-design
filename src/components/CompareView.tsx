import React, { useState, useMemo, useEffect } from 'react';
import {
  GitCompare,
  Sparkles,
  SlidersHorizontal,
  DollarSign,
  BarChart2,
  FileSpreadsheet,
  ChevronDown,
} from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';
import { ComparisonProfile } from '../data/comparisonData';
import { getComparisonProfile } from '../services/compareEngine';
import { CompareHeader } from './compare/CompareHeader';
import { CompareModeSwitcher, CompareMode } from './compare/CompareModeSwitcher';
import { CompareToolSelector } from './compare/CompareToolSelector';
import { ReferencePricingTable } from './compare/ReferencePricingTable';
import { ReferenceQuickDetails } from './compare/ReferenceQuickDetails';
import { ManualOverview } from './compare/ManualOverview';
import { ManualViewDetails } from './compare/ManualViewDetails';
import { AIComparisonView } from './compare/AIComparisonView';

export type ManualSubTab = 'pricing' | 'overview' | 'details';

interface CompareViewProps {
  comparedTools: ToolItem[];
  allTools: ToolItem[];
  onRemoveTool: (id: string) => void;
  onAddTool: (id: string) => void;
  onClearAll: () => void;
  onSelectTool: (tool: ToolItem) => void;
  onToast: (msg: string) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  comparedTools,
  allTools,
  onRemoveTool,
  onAddTool,
  onClearAll,
  onSelectTool,
  onToast,
}) => {
  // Read mode from URL search param or localStorage ('manual' or 'ai')
  const [mode, setMode] = useState<CompareMode>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlMode = params.get('mode');
      if (urlMode === 'ai' || urlMode === 'manual') return urlMode;
      const saved = localStorage.getItem('tf_compare_mode');
      if (saved === 'ai' || saved === 'manual') return saved;
    } catch {
      // ignore
    }
    return 'manual';
  });

  // Manual subtab ('overview' is default as requested, 'pricing', 'details')
  const [manualSubTab, setManualSubTab] = useState<ManualSubTab>(() => {
    const params = new URLSearchParams(window.location.search);
    const sub = params.get('tab');
    if (sub === 'overview' || sub === 'details' || sub === 'pricing') return sub;
    return 'overview';
  });

  const [selectedGoal, setSelectedGoal] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('goal') || 'General Use';
  });

  // Contender bar expansion state (default collapsed; auto-collapse when tools selected/added)
  const [isContenderBarExpanded, setIsContenderBarExpanded] = useState<boolean>(false);

  const handleAddToolWithCollapse = (id: string) => {
    onAddTool(id);
    setIsContenderBarExpanded(false);
  };

  const handleLoadPresetWithCollapse = (ids: string[]) => {
    onClearAll();
    ids.forEach((id) => onAddTool(id));
    setIsContenderBarExpanded(false);
    onToast(`Loaded comparison stack (${ids.length} tools)`);
  };

  const DEFAULT_ANALYSE_FACTORS = [
    'rating',
    'performance',
    'pricing',
    'features',
    'privacy',
    'bestFor',
  ];

  // Dynamic factors for ManualOverview with tf_analyse_selected persistence
  const [selectedFactorKeys, setSelectedFactorKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_analyse_selected');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, 6);
        }
      }
    } catch (e) {
      // ignore
    }
    return DEFAULT_ANALYSE_FACTORS;
  });

  // Persist factor selections to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_analyse_selected', JSON.stringify(selectedFactorKeys));
    } catch (e) {
      // ignore
    }
  }, [selectedFactorKeys]);

  // Persist mode to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_compare_mode', mode);
    } catch {
      // ignore
    }
  }, [mode]);

  // Calculate structured profiles for contenders
  const profiles: Record<string, ComparisonProfile> = useMemo(() => {
    const map: Record<string, ComparisonProfile> = {};
    comparedTools.forEach((t) => {
      map[t.id] = getComparisonProfile(t);
    });
    return map;
  }, [comparedTools]);

  // Sync state to URL search parameters
  useEffect(() => {
    if (comparedTools.length > 0) {
      const toolIds = comparedTools.map((t) => t.id).join(',');
      const params = new URLSearchParams(window.location.search);
      params.set('compare', toolIds);
      if (mode === 'ai') {
        params.set('mode', 'ai');
        params.set('goal', selectedGoal);
        params.delete('tab');
      } else {
        params.delete('mode');
        params.delete('goal');
        params.set('tab', manualSubTab);
      }
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, '', newUrl);
    }
  }, [comparedTools, mode, selectedGoal, manualSubTab]);

  const handleToggleFactor = (key: string) => {
    setSelectedFactorKeys((prev) => {
      if (prev.includes(key)) {
        if (prev.length <= 1) return prev; // Keep at least one factor
        return prev.filter((k) => k !== key);
      } else {
        if (prev.length >= 6) {
          onToast('Maximum 6 analysis factors can be selected simultaneously');
          return prev;
        }
        return [...prev, key];
      }
    });
  };

  const handleShareLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      onToast('Comparison link copied to clipboard!');
    } else {
      onToast('Link ready in your address bar');
    }
  };

  const handleExportCsv = () => {
    if (comparedTools.length === 0) return;

    const headers = [
      'Name',
      'Category',
      'Provider',
      'Rating',
      'Saves',
      'Monthly Price',
      'Pricing Type',
      'Has API',
      'Context Window',
      'Primary Models',
      'Description',
      'Website',
    ];

    const rows = comparedTools.map((t) => [
      `"${t.name.replace(/"/g, '""')}"`,
      `"${t.category}"`,
      `"${t.provider}"`,
      t.rating,
      t.saves,
      `"${t.pricingText}"`,
      `"${t.pricingType}"`,
      t.hasApi ? 'Yes' : 'No',
      `"${t.contextWindow || 'N/A'}"`,
      `"${t.models.join('; ')}"`,
      `"${t.description.replace(/"/g, '""')}"`,
      `"${t.websiteUrl}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `toolfounder-compare-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast('Exported comparison to CSV');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-200">
      {/* 1. Compare Header */}
      <CompareHeader
        toolCount={comparedTools.length}
        onClearAll={onClearAll}
      />

      {/* 2. Top-Level Mode Switcher & Universal Added Tools Contender Edit Button */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <CompareModeSwitcher
          mode={mode}
          onSelectMode={(newMode) => {
            setMode(newMode);
            onToast(
              `Switched to ${newMode === 'ai' ? 'AI Intelligence Analysis' : 'Manual Comparison'}`
            );
          }}
        />

        <button
          type="button"
          onClick={() => setIsContenderBarExpanded((prev) => !prev)}
          className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all shadow-2xs ${
            isContenderBarExpanded
              ? 'border-[#12100E] bg-[#12100E] text-white'
              : 'border-[#DDD6C9] bg-white text-[#12100E] hover:border-[#12100E]'
          }`}
          title="Open tool selector to add or edit compared tools"
        >
          <span>Added Tools</span>
          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${isContenderBarExpanded ? 'bg-white/20 text-white' : 'bg-[#FAF6F0] text-[#12100E] border border-[#DDD6C9]'}`}>
            {comparedTools.length}/5
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              isContenderBarExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* 3. Contender Selector & Stacks Toolbar */}
      {isContenderBarExpanded && (
        <CompareToolSelector
          selectedTools={comparedTools}
          allTools={allTools}
          onAddTool={handleAddToolWithCollapse}
          onRemoveTool={onRemoveTool}
          onLoadPreset={handleLoadPresetWithCollapse}
        />
      )}

      {/* Main Content Area */}
      {comparedTools.length < 2 ? (
        <div className="rounded-2xl border border-dashed border-[#DDD6C9] bg-white p-12 text-center shadow-2xs space-y-4">
          <GitCompare className="mx-auto h-9 w-9 text-[#8C8275]" />
          <div>
            <h3 className="text-base font-bold text-[#12100E]">
              Please select at least 2 AI tools to compare
            </h3>
            <p className="mt-1 text-xs text-[#665E55]">
              Click the "Added Tools" button above to add tools or select one of the quick stacks.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsContenderBarExpanded(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#12100E] text-white px-5 py-2 text-xs font-bold shadow-xs hover:bg-black transition-colors"
          >
            <span>Open Added Tools / Edit Contenders</span>
          </button>
        </div>
      ) : mode === 'ai' ? (
        /* AI COMPARISON MODE */
        <div className="space-y-6">
          <AIComparisonView
            tools={comparedTools}
            allTools={allTools}
            profiles={profiles}
            selectedGoal={selectedGoal}
            onSelectGoal={setSelectedGoal}
            onSelectTool={onSelectTool}
            onToast={onToast}
            isContenderBarExpanded={isContenderBarExpanded}
            onToggleContenderBar={() => setIsContenderBarExpanded((prev) => !prev)}
          />
        </div>
      ) : (
        /* MANUAL COMPARISON MODE */
        <div className="space-y-6">
          {/* Manual Comparison Sub-Navigation Tabs */}
          <div className="flex items-center justify-between border-b border-[#DDD6C9] pb-3 flex-wrap gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-[#DDD6C9] bg-[#FAF6F0] p-1 text-xs font-semibold shadow-2xs">
              <button
                type="button"
                onClick={() => setManualSubTab('overview')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-all ${
                  manualSubTab === 'overview'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                <BarChart2 className="h-3.5 w-3.5" />
                <span>Overview &amp; Takeaways</span>
              </button>

              <button
                type="button"
                onClick={() => setManualSubTab('pricing')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-all ${
                  manualSubTab === 'pricing'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                <DollarSign className="h-3.5 w-3.5" />
                <span>Pricing Comparison</span>
              </button>

              <button
                type="button"
                onClick={() => setManualSubTab('details')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-all ${
                  manualSubTab === 'details'
                    ? 'bg-[#12100E] text-white shadow-xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>View Details</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-[11px] text-[#8C8275]">
                Objective verified metrics • User-controlled comparison
              </div>
            </div>
          </div>

          {/* SubTab 1: Overview & Takeaways (Dynamic Factors + 6 Leader Cards + Snapshots) */}
          {manualSubTab === 'overview' && (
            <div className="animate-in fade-in duration-150">
              <ManualOverview
                tools={comparedTools}
                profiles={profiles}
                selectedFactorKeys={selectedFactorKeys}
                onToggleFactor={handleToggleFactor}
                onSetFactors={setSelectedFactorKeys}
                onSelectTool={onSelectTool}
              />
            </div>
          )}

          {/* SubTab 2: Pricing & Quick Details */}
          {manualSubTab === 'pricing' && (
            <div className="space-y-8 animate-in fade-in duration-150">
              <ReferencePricingTable
                tools={comparedTools}
                onToggleCompareMode={() => setMode('ai')}
                isAiModeActive={false}
              />
              <ReferenceQuickDetails
                tools={comparedTools}
                onToast={onToast}
              />
            </div>
          )}

          {/* SubTab 3: Full Technical Data Sheet (Sticky Columns, Full feature & privacy matrix) */}
          {manualSubTab === 'details' && (
            <div className="animate-in fade-in duration-150">
              <ManualViewDetails
                tools={comparedTools}
                profiles={profiles}
                onSelectTool={onSelectTool}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo, useEffect } from 'react';
import {
  Bookmark,
  DollarSign,
  FolderOpen,
  Clock,
  Search,
  Plus,
  ExternalLink,
  Sparkles,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  BarChart3,
  Trash2,
  CreditCard,
  PlusCircle,
  ArrowRight,
  LayoutGrid,
  ArrowLeft,
  X,
  Layers,
  Heart,
  Share2,
  Edit3,
} from 'lucide-react';
import { ToolItem, CuratedCollection } from '../data/toolfounderData';
import { NavTab } from './Header';
import { ToolCard } from './ToolCard';

export interface SubscriptionItem {
  id: string;
  toolName: string;
  monthlyCost: number;
  billingFrequency: 'monthly' | 'yearly';
  renewalDate: string;
  currency: string;
}

export interface CustomStack {
  id: string;
  name: string;
  description: string;
  category: string;
  toolIds: string[];
  isFavorite?: boolean;
}

export interface WorkspaceViewProps {
  savedTools: ToolItem[];
  customCollections: CuratedCollection[];
  allTools?: ToolItem[];
  onSelectTool: (tool: ToolItem) => void;
  onRemoveSaved: (toolId: string) => void;
  onAddSaved?: (toolId: string) => void;
  onClearAllSaved: () => void;
  onOpenCreateCollection: () => void;
  onSelectCollection: (col: CuratedCollection) => void;
  onDeleteCustomCollection: (id: string) => void;
  onAddCustomCollection?: (col: CuratedCollection) => void;
  onUpdateCustomCollections?: React.Dispatch<React.SetStateAction<CuratedCollection[]>>;
  comparedToolIds: Set<string>;
  onToggleCompare: (id: string) => void;
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: NavTab) => void;
}

const COLLECTION_COLORS = [
  'from-indigo-600 to-purple-600',
  'from-emerald-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-blue-600 to-cyan-600',
  'from-rose-600 to-pink-600',
  'from-violet-600 to-fuchsia-600',
];

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  savedTools,
  customCollections,
  allTools = [],
  onSelectTool,
  onRemoveSaved,
  onOpenCreateCollection,
  onDeleteCustomCollection,
  onUpdateCustomCollections,
  comparedToolIds,
  onToggleCompare,
  onToast,
}) => {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'collections' | 'stacks' | 'saved' | 'cost'>('collections');

  // Search & Filter for Saved Tools
  const [savedSearchQuery, setSavedSearchQuery] = useState('');
  const [pricingFilter, setPricingFilter] = useState<'All' | 'Free' | 'Freemium' | 'Paid'>('All');
  const [savedSortBy, setSavedSortBy] = useState<'name' | 'rating' | 'cost'>('name');

  // Collections Search & Sort
  const [collectionSearch, setCollectionSearch] = useState('');
  const [collectionSort, setCollectionSort] = useState<'updated' | 'alpha'>('updated');

  // Active collection detail view
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);

  // Custom Stacks state stored in localStorage
  const [customStacks, setCustomStacks] = useState<CustomStack[]>(() => {
    try {
      const stored = localStorage.getItem('tf_workspace_custom_stacks');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      {
        id: 'stack-1',
        name: 'Full-Stack Rapid Prototyping',
        description: 'V0 for UI scaffolding, Claude for backend logic, and Cursor for IDE workflow.',
        category: 'Engineering & Development',
        toolIds: ['claude-3-5-sonnet', 'cursor-ai', 'v0-dev'],
        isFavorite: true,
      },
    ];
  });

  // Create/Edit Stack Modal State
  const [isStackModalOpen, setIsStackModalOpen] = useState(false);
  const [editingStackId, setEditingStackId] = useState<string | null>(null);
  const [stackName, setStackName] = useState('My Custom AI Stack');
  const [stackDesc, setStackDesc] = useState('A personalized combination of AI tools for rapid software building.');
  const [stackCategory, setStackCategory] = useState('Full-Stack Development');
  const [stackToolIds, setStackToolIds] = useState<string[]>(['chatgpt', 'claude-3-5-sonnet']);
  const [isFavoriteStack, setIsFavoriteStack] = useState(false);

  // Add Tool to Stack Picker Modal
  const [isToolPickerOpen, setIsToolPickerOpen] = useState(false);
  const [toolPickerQuery, setToolPickerQuery] = useState('');

  // Add Tools to Collection Modal State
  const [isAddToolsModalOpen, setIsAddToolsModalOpen] = useState(false);
  const [toolSearchQuery, setToolSearchQuery] = useState('');

  // Subscriptions state stored in localStorage
  const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>(() => {
    try {
      const stored = localStorage.getItem('tf_workspace_subscriptions');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      { id: 'sub-1', toolName: 'ChatGPT Plus', monthlyCost: 20, billingFrequency: 'monthly', renewalDate: '2026-11-15', currency: 'USD' },
      { id: 'sub-2', toolName: 'Claude Pro', monthlyCost: 20, billingFrequency: 'monthly', renewalDate: '2026-11-20', currency: 'USD' },
      { id: 'sub-3', toolName: 'Midjourney', monthlyCost: 30, billingFrequency: 'monthly', renewalDate: '2026-11-25', currency: 'USD' },
    ];
  });

  const [monthlyBudgetLimit, setMonthlyBudgetLimit] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('tf_workspace_budget_limit');
      if (stored) return parseFloat(stored);
    } catch {}
    return 150;
  });

  const [isAddSubModalOpen, setIsAddSubModalOpen] = useState(false);
  const [newSubToolName, setNewSubToolName] = useState('');
  const [newSubCost, setNewSubCost] = useState('20');
  const [newSubBilling, setNewSubBilling] = useState<'monthly' | 'yearly'>('monthly');

  const [isWorkspaceToolsExpanded, setIsWorkspaceToolsExpanded] = useState(false);

  // Sync custom stacks
  useEffect(() => {
    try {
      localStorage.setItem('tf_workspace_custom_stacks', JSON.stringify(customStacks));
    } catch {}
  }, [customStacks]);

  useEffect(() => {
    try {
      localStorage.setItem('tf_workspace_subscriptions', JSON.stringify(subscriptions));
    } catch {}
  }, [subscriptions]);

  useEffect(() => {
    try {
      localStorage.setItem('tf_workspace_budget_limit', monthlyBudgetLimit.toString());
    } catch {}
  }, [monthlyBudgetLimit]);

  const totalMonthlySpending = useMemo(() => {
    return subscriptions.reduce((acc, sub) => {
      const cost = Number(sub.monthlyCost) || 0;
      return acc + (sub.billingFrequency === 'yearly' ? cost / 12 : cost);
    }, 0);
  }, [subscriptions]);

  const budgetUtilization = useMemo(() => {
    if (monthlyBudgetLimit <= 0) return 0;
    return Math.min(Math.round((totalMonthlySpending / monthlyBudgetLimit) * 100), 100);
  }, [totalMonthlySpending, monthlyBudgetLimit]);

  const recentlyViewedCount = useMemo(() => {
    return Math.max(savedTools.length * 2 + 5, 12);
  }, [savedTools]);

  // Estimated cost for current stack in modal
  const stackEstimatedCost = useMemo(() => {
    let total = 0;
    stackToolIds.forEach((id) => {
      const tool = allTools.find((t) => t.id === id) || savedTools.find((t) => t.id === id);
      if (tool) total += tool.monthlyCost || 0;
    });
    return total > 0 ? `$${total}/mo` : '$0/mo';
  }, [stackToolIds, allTools, savedTools]);

  const filteredSavedTools = useMemo(() => {
    return savedTools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(savedSearchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(savedSearchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(savedSearchQuery.toLowerCase());
      if (!matchesSearch) return false;
      if (pricingFilter !== 'All' && tool.pricingType !== pricingFilter) return false;
      return true;
    }).sort((a, b) => {
      if (savedSortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (savedSortBy === 'cost') return (b.monthlyCost || 0) - (a.monthlyCost || 0);
      return a.name.localeCompare(b.name);
    });
  }, [savedTools, savedSearchQuery, pricingFilter, savedSortBy]);

  const filteredCollections = useMemo(() => {
    return customCollections.filter((col) => {
      return (
        col.title.toLowerCase().includes(collectionSearch.toLowerCase()) ||
        col.description.toLowerCase().includes(collectionSearch.toLowerCase())
      );
    }).sort((a, b) => {
      if (collectionSort === 'alpha') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [customCollections, collectionSearch, collectionSort]);

  const activeCollection = useMemo(() => {
    if (!selectedCollectionId) return null;
    return customCollections.find((c) => c.id === selectedCollectionId) || null;
  }, [selectedCollectionId, customCollections]);

  const activeCollectionTools = useMemo(() => {
    if (!activeCollection) return [];
    return activeCollection.toolIds
      .map((id) => allTools.find((t) => t.id === id) || savedTools.find((t) => t.id === id))
      .filter(Boolean) as ToolItem[];
  }, [activeCollection, allTools, savedTools]);

  const handleOpenCreateStackModal = () => {
    setEditingStackId(null);
    setStackName('My Custom AI Stack');
    setStackDesc('A personalized combination of AI tools for rapid software building.');
    setStackCategory('Full-Stack Development');
    setStackToolIds(['chatgpt', 'claude-3-5-sonnet']);
    setIsFavoriteStack(false);
    setIsStackModalOpen(true);
  };

  const handleOpenEditStackModal = (stack: CustomStack) => {
    setEditingStackId(stack.id);
    setStackName(stack.name);
    setStackDesc(stack.description);
    setStackCategory(stack.category);
    setStackToolIds(stack.toolIds);
    setIsFavoriteStack(!!stack.isFavorite);
    setIsStackModalOpen(true);
  };

  const handleSaveStack = () => {
    if (!stackName.trim()) {
      onToast('Please enter a stack name');
      return;
    }
    if (editingStackId) {
      setCustomStacks((prev) =>
        prev.map((s) =>
          s.id === editingStackId
            ? { ...s, name: stackName, description: stackDesc, category: stackCategory, toolIds: stackToolIds, isFavorite: isFavoriteStack }
            : s
        )
      );
      onToast(`Updated stack "${stackName}" successfully!`);
    } else {
      const newStack: CustomStack = {
        id: `stack-${Date.now()}`,
        name: stackName,
        description: stackDesc,
        category: stackCategory,
        toolIds: stackToolIds,
        isFavorite: isFavoriteStack,
      };
      setCustomStacks([newStack, ...customStacks]);
      onToast(`Created stack "${stackName}" successfully!`);
    }
    setIsStackModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 p-4 sm:p-8 pb-36 space-y-8 font-sans relative">
      {/* 1. Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Creative Workspace</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-serif-heading">
            {selectedCollectionId ? activeCollection?.title : 'Creative Workspace'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {selectedCollectionId
              ? activeCollection?.description
              : 'Organise your favourite AI tools, custom collections, custom stacks, and subscription expenses.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedCollectionId ? (
            <button
              type="button"
              onClick={() => setSelectedCollectionId(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Collections</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOpenCreateStackModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Create Stack</span>
            </button>
          )}
        </div>
      </div>

      {!selectedCollectionId ? (
        <>
          {/* 2. Four Overview Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Saved Tools */}
            <div
              onClick={() => setActiveWorkspaceTab('saved')}
              className={`group relative rounded-2xl border p-5 transition-all cursor-pointer shadow-md ${
                activeWorkspaceTab === 'saved'
                  ? 'border-indigo-500 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/70 hover:bg-slate-900 hover:border-indigo-500/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/25">
                  <Bookmark className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-purple-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Manage <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {savedTools.length}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 font-medium">AI tools saved</div>
            </div>

            {/* Card 2: Monthly Budget */}
            <div
              onClick={() => setActiveWorkspaceTab('cost')}
              className={`group relative rounded-2xl border p-5 transition-all cursor-pointer shadow-md ${
                activeWorkspaceTab === 'cost'
                  ? 'border-emerald-500 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/70 hover:bg-slate-900 hover:border-emerald-500/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                  <DollarSign className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Analytics <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                ${Math.round(totalMonthlySpending)}/mo
              </div>
              <div className="text-xs text-slate-400 mt-0.5 font-medium">
                Budget limit: ${monthlyBudgetLimit} ({budgetUtilization}%)
              </div>
            </div>

            {/* Card 3: Collections & Stacks */}
            <div
              onClick={() => setActiveWorkspaceTab('stacks')}
              className={`group relative rounded-2xl border p-5 transition-all cursor-pointer shadow-md ${
                activeWorkspaceTab === 'stacks'
                  ? 'border-amber-500 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/70 hover:bg-slate-900 hover:border-amber-500/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/25">
                  <Layers className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-amber-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  View <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {customStacks.length}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 font-medium">Custom Stacks</div>
            </div>

            {/* Card 4: Recently Viewed */}
            <div
              onClick={() => setActiveWorkspaceTab('saved')}
              className="group relative rounded-2xl border border-slate-800 bg-slate-900/70 hover:bg-slate-900 p-5 transition-all cursor-pointer hover:border-blue-500/50 shadow-md"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/25">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-blue-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  History <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {recentlyViewedCount}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 font-medium">Last 30 days</div>
            </div>
          </div>

          {/* 3. Three Main Horizontal Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setActiveWorkspaceTab('stacks')}
              className={`flex items-center justify-center gap-2.5 p-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                activeWorkspaceTab === 'stacks'
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-indigo-500/40'
              }`}
            >
              <Layers className="h-4 w-4 text-indigo-400" />
              <span>CUSTOM STACKS</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspaceTab('collections')}
              className={`flex items-center justify-center gap-2.5 p-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                activeWorkspaceTab === 'collections'
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/20'
                  : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-emerald-500/40'
              }`}
            >
              <FolderOpen className="h-4 w-4 text-emerald-400" />
              <span>CUSTOM COLLECTIONS</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspaceTab('cost')}
              className={`flex items-center justify-center gap-2.5 p-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                activeWorkspaceTab === 'cost'
                  ? 'bg-amber-600 text-white border-amber-500 shadow-lg shadow-amber-600/20'
                  : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-amber-500/40'
              }`}
            >
              <BarChart3 className="h-4 w-4 text-amber-400" />
              <span>COST ANALYSIS & SPENDING</span>
            </button>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex border-b border-slate-800 gap-4 overflow-x-auto">
            {[
              { id: 'stacks', label: `Custom Stacks (${customStacks.length})` },
              { id: 'collections', label: `Collections (${customCollections.length})` },
              { id: 'saved', label: `Saved Tools (${savedTools.length})` },
              { id: 'cost', label: `Cost Analysis ($${Math.round(totalMonthlySpending)}/mo)` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveWorkspaceTab(tab.id as any)}
                className={`pb-3 text-xs font-bold tracking-wide transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
                  activeWorkspaceTab === tab.id
                    ? 'border-indigo-500 text-indigo-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 4. MAIN ANALYTICS PANEL & VIEW CONTENT */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl space-y-6">
            {/* TAB 1: CUSTOM STACKS (Create Stack Pull-up Interface & Management) */}
            {activeWorkspaceTab === 'stacks' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">Custom AI Tool Stacks</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Build and manage personalized tool workflows for specific projects.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenCreateStackModal}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Create New Stack</span>
                  </button>
                </div>

                {customStacks.length === 0 ? (
                  <div className="py-20 text-center text-slate-400 space-y-3">
                    <Layers className="h-12 w-12 mx-auto text-slate-600" />
                    <p className="text-sm font-bold text-white">No custom stacks built yet.</p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Combine multiple AI tools into a unified working stack for development, research, or creative design.
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenCreateStackModal}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md cursor-pointer inline-flex items-center gap-2"
                    >
                      <Plus className="h-4 w-4" /> Build Stack
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {customStacks.map((stack) => {
                      const stackTools = stack.toolIds
                        .map((id) => allTools.find((t) => t.id === id) || savedTools.find((t) => t.id === id))
                        .filter(Boolean) as ToolItem[];
                      const estCost = stackTools.reduce((acc, t) => acc + (t.monthlyCost || 0), 0);

                      return (
                        <div
                          key={stack.id}
                          className="group relative rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-900 p-6 shadow-xl hover:border-indigo-500/50 transition-all flex flex-col justify-between"
                        >
                          <div className="space-y-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center text-white shadow-lg">
                                  <Layers className="h-6 w-6" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                                      {stack.name}
                                    </h4>
                                    {stack.isFavorite && <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />}
                                  </div>
                                  <span className="text-[11px] text-indigo-300 font-medium">{stack.category}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditStackModal(stack)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Edit Stack"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (window.confirm(`Delete custom stack "${stack.name}"?`)) {
                                      setCustomStacks(customStacks.filter((s) => s.id !== stack.id));
                                      onToast(`Deleted stack "${stack.name}"`);
                                    }
                                  }}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Delete Stack"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{stack.description}</p>

                            {/* Stack Tool Logos Preview */}
                            <div className="flex items-center gap-1.5 pt-2">
                              <span className="text-[10px] text-slate-500 font-medium mr-1">Stack Tools ({stackTools.length}):</span>
                              {stackTools.map((t) => (
                                <div
                                  key={t.id}
                                  className={`h-6 w-6 rounded-lg ${t.color || 'bg-indigo-600'} text-white text-[10px] font-bold flex items-center justify-center shadow-2xs`}
                                  title={t.name}
                                >
                                  {t.initials || t.name.slice(0, 2).toUpperCase()}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-5 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                            <span className="text-xs font-semibold text-emerald-400">Est. Cost: ${estCost}/mo</span>
                            <button
                              type="button"
                              onClick={() => handleOpenEditStackModal(stack)}
                              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <span>Configure Stack</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: CUSTOM COLLECTIONS */}
            {activeWorkspaceTab === 'collections' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">Custom Collections</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Organize saved AI tools into custom categories.</p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCreateCollection}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-xs cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Collection</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {customCollections.map((col) => (
                    <div key={col.id} className="p-5 rounded-2xl border border-slate-800 bg-slate-950/80 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white">{col.title}</h4>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {col.toolIds.length} Tools
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{col.description}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
                        <span className="text-indigo-400 font-medium">Est. Cost: {col.monthlyCost}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedCollectionId(col.id)}
                            className="text-xs font-bold text-indigo-400 hover:underline cursor-pointer"
                          >
                            View Tools →
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCustomCollection(col.id)}
                            className="text-slate-500 hover:text-rose-400 cursor-pointer"
                            title="Delete Collection"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SAVED TOOLS LIBRARY */}
            {activeWorkspaceTab === 'saved' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">Saved Tools Library</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Bookmarked AI tools.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      onSelect={(t) => onSelectTool(t)}
                      isSaved={true}
                      onToggleSave={(id) => {
                        onRemoveSaved(id);
                        onToast(`Removed ${tool.name} from saved tools`);
                      }}
                      isCompared={comparedToolIds.has(tool.id)}
                      onToggleCompare={onToggleCompare}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: COST ANALYSIS */}
            {activeWorkspaceTab === 'cost' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">AI Subscription Cost Analysis</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Manage active subscriptions and monthly budget.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddSubModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs cursor-pointer"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Add Subscription</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                    <span className="text-xs text-slate-400 block font-medium">Total Monthly Spending</span>
                    <div className="text-2xl font-extrabold text-emerald-400 mt-1">${Math.round(totalMonthlySpending)}/mo</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                    <span className="text-xs text-slate-400 block font-medium">Projected Yearly Cost</span>
                    <div className="text-2xl font-extrabold text-indigo-400 mt-1">${Math.round(totalMonthlySpending * 12)}/yr</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                    <span className="text-xs text-slate-400 block font-medium">Remaining Budget</span>
                    <div className="text-2xl font-extrabold text-emerald-400 mt-1">${Math.round(monthlyBudgetLimit - totalMonthlySpending)}/mo</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {subscriptions.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950">
                      <div className="text-xs font-bold text-white">{sub.toolName} - ${sub.monthlyCost}/mo</div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubscriptions(subscriptions.filter(s => s.id !== sub.id));
                          onToast('Subscription removed');
                        }}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        /* INDIVIDUAL COLLECTION DETAIL PAGE */
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg">
                📁
              </div>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">{activeCollection?.title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{activeCollection?.description}</p>
                <div className="flex items-center gap-3 text-xs text-indigo-300 mt-2 font-medium">
                  <span>{activeCollectionTools.length} AI Tools included</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAddToolsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Tools to Collection</span>
            </button>
          </div>

          {activeCollectionTools.length === 0 ? (
            <div className="py-20 text-center text-slate-400 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/50">
              <Bookmark className="h-10 w-10 mx-auto text-slate-600" />
              <p className="text-sm font-bold text-white">This collection is empty.</p>
              <button
                type="button"
                onClick={() => setIsAddToolsModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-2"
              >
                <Plus className="h-4 w-4" /> Add Tools
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeCollectionTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  onSelect={(t) => onSelectTool(t)}
                  isSaved={true}
                  onToggleSave={(id) => {
                    if (activeCollection && onUpdateCustomCollections) {
                      const updatedToolIds = activeCollection.toolIds.filter((tid) => tid !== id);
                      onUpdateCustomCollections((prev) =>
                        prev.map((c) => (c.id === activeCollection.id ? { ...c, toolIds: updatedToolIds } : c))
                      );
                      onToast(`Removed ${tool.name} from collection`);
                    }
                  }}
                  isCompared={comparedToolIds.has(tool.id)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= CREATE / EDIT STACK MODAL (Pull-up Interface) ================= */}
      {isStackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-3xl rounded-3xl border border-indigo-500/30 bg-[#0F172A] p-6 sm:p-8 text-white space-y-6 shadow-2xl relative my-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {editingStackId ? 'Edit Custom AI Stack' : 'Create Custom AI Stack'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Category: <span className="text-indigo-300 font-semibold">{stackCategory}</span> · {stackToolIds.length} tools selected
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsFavoriteStack(!isFavoriteStack)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    isFavoriteStack
                      ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                  title="Favorite Stack"
                >
                  <Heart className={`h-4 w-4 ${isFavoriteStack ? 'fill-rose-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    onToast('Stack share link copied to clipboard!');
                  }}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 hover:text-white transition-colors cursor-pointer"
                  title="Share Stack"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsStackModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Editable Stack Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Stack Name *</label>
                <input
                  type="text"
                  value={stackName}
                  onChange={(e) => setStackName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-700 bg-slate-900 text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
                <select
                  value={stackCategory}
                  onChange={(e) => setStackCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-700 bg-slate-900 text-white focus:outline-hidden"
                >
                  <option value="Full-Stack Development">Full-Stack Development</option>
                  <option value="Engineering & Architecture">Engineering & Architecture</option>
                  <option value="Creative & Visual Production">Creative & Visual Production</option>
                  <option value="Deep Research & Synthesis">Deep Research & Synthesis</option>
                  <option value="Solo Founder Growth">Solo Founder Growth</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Description</label>
              <textarea
                rows={2}
                value={stackDesc}
                onChange={(e) => setStackDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-700 bg-slate-900 text-white focus:outline-hidden"
              />
            </div>

            {/* Selected Tool List in Stack */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Selected Tools in Stack ({stackToolIds.length})
                </h4>
                <button
                  type="button"
                  onClick={() => setIsToolPickerOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold hover:bg-indigo-600 hover:text-white transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Tool to Stack
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {stackToolIds.map((toolId) => {
                  const tool = allTools.find((t) => t.id === toolId) || savedTools.find((t) => t.id === toolId);
                  if (!tool) return null;

                  return (
                    <div
                      key={tool.id}
                      className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/80 hover:bg-slate-950 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-9 w-9 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs"
                          style={{ backgroundColor: tool.color }}
                        >
                          {tool.initials}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{tool.name}</div>
                          <div className="text-[10px] text-slate-400">{tool.category} · ${tool.monthlyCost || 0}/mo</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectTool(tool)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-semibold hover:bg-slate-700 cursor-pointer"
                        >
                          Specs
                        </button>
                        <button
                          type="button"
                          onClick={() => setStackToolIds(stackToolIds.filter((id) => id !== tool.id))}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                          title="Remove from stack"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div>
                <span className="text-xs text-slate-400 block">Estimated Monthly Cost</span>
                <span className="text-base font-extrabold text-emerald-400">{stackEstimatedCost}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsStackModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSaveStack}
                  className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  Save Stack to Workspace
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tool Picker Modal for Stack Builder */}
      {isToolPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Select Tool to Add to Stack</h3>
              <button onClick={() => setIsToolPickerOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Search AI tools library..."
              value={toolPickerQuery}
              onChange={(e) => setToolPickerQuery(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-700 bg-slate-900 text-white placeholder-slate-500 focus:outline-hidden"
            />

            <div className="flex-1 overflow-y-auto space-y-2 max-h-[50vh]">
              {(allTools.length > 0 ? allTools : savedTools)
                .filter((t) => !stackToolIds.includes(t.id))
                .filter((t) => t.name.toLowerCase().includes(toolPickerQuery.toLowerCase()))
                .map((tool) => (
                  <div key={tool.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 transition-colors">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-9 w-9 rounded-xl text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs"
                        style={{ backgroundColor: tool.color }}
                      >
                        {tool.initials}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{tool.name}</div>
                        <div className="text-[10px] text-slate-400">{tool.category} · ${tool.monthlyCost || 0}/mo</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setStackToolIds([...stackToolIds, tool.id]);
                        onToast(`Added ${tool.name} to stack`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setIsToolPickerOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

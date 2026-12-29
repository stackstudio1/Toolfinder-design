import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  SEEDED_TOOLS,
  CURATED_COLLECTIONS,
  ToolItem,
  CuratedCollection,
  CategoryType,
} from './data/toolfounderData';
import { Header, NavTab } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { TrendingSection } from './components/TrendingSection';
import { CuratedCollections } from './components/CuratedCollections';
import { CreateCollectionModal } from './components/CreateCollectionModal';
import { ToolDetailDrawer } from './components/ToolDetailDrawer';
import { CompareBar } from './components/CompareBar';
import { CompareView } from './components/CompareView';
import { DiscoverView } from './components/DiscoverView';
import { WorkspaceView } from './components/WorkspaceView';
import { PricingView } from './components/PricingView';
import { SocialMediaView } from './components/SocialMediaView';
import { UserProfileModal } from './components/UserProfileModal';
import { UserProfileData, loadUserProfile } from './data/userProfileData';
import { SidebarFilterState } from './components/discover/DiscoverSidebar';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const viewParam = params.get('view');
      if (viewParam && ['home', 'social', 'discover', 'compare', 'pricing', 'workspace'].includes(viewParam)) {
        return viewParam as NavTab;
      }
      if (params.get('compare') || params.get('mode')) {
        return 'compare';
      }
      const saved = localStorage.getItem('tf_active_tab');
      if (saved && ['home', 'social', 'discover', 'compare', 'pricing', 'workspace'].includes(saved)) {
        return saved as NavTab;
      }
    } catch {
      // ignore
    }
    return 'compare';
  });
  const [tools] = useState<ToolItem[]>(SEEDED_TOOLS);

  // Saved Tools in localStorage (tf_saved)
  const [savedToolIds, setSavedToolIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('tf_saved');
      if (stored) {
        const parsed = JSON.parse(stored);
        return new Set(parsed);
      }
    } catch {
      // ignore
    }
    return new Set(['chatgpt', 'claude-3-5-sonnet', 'cursor']);
  });

  // Compared Tools in localStorage (tf_compare)
  const [comparedToolIds, setComparedToolIds] = useState<Set<string>>(() => {
    try {
      // check URL query first
      const params = new URLSearchParams(window.location.search);
      const urlCompare = params.get('compare');
      if (urlCompare) {
        return new Set(urlCompare.split(',').filter(Boolean));
      }
      const stored = localStorage.getItem('tf_compare');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          !(parsed.length === 2 && parsed.includes('sora') && parsed.includes('runway-gen3'))
        ) {
          return new Set(parsed);
        }
      }
    } catch {
      // ignore
    }
    return new Set([
      'chatgpt',
      'claude-3-5-sonnet',
      'gemini-1-5-pro',
      'perplexity-ai',
      'midjourney-v6',
    ]);
  });

  // Custom Collections in localStorage (tf_customCols)
  const [customCollections, setCustomCollections] = useState<CuratedCollection[]>(() => {
    try {
      const stored = localStorage.getItem('tf_customCols');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  // Category selection in trending
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(() => {
    try {
      const stored = localStorage.getItem('tf_trending_category');
      if (stored) return stored as CategoryType;
    } catch {
      // ignore
    }
    return 'All';
  });

  // Global search input state
  const [searchQuery, setSearchQuery] = useState('');
  const [discoverFilters, setDiscoverFilters] = useState<Partial<SidebarFilterState>>({});

  // Modals & Drawer State
  const [activeDrawerTool, setActiveDrawerTool] = useState<ToolItem | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfileData>(() => loadUserProfile());

  // Website Global Theme State ('light' | 'dark')
  const [siteTheme, setSiteTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('tf_site_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // ignore
    }
    return 'light';
  });

  // Apply dark class to documentElement whenever siteTheme changes
  useEffect(() => {
    try {
      localStorage.setItem('tf_site_theme', siteTheme);
      if (siteTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch {
      // ignore
    }
  }, [siteTheme]);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (msg: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Sync saved tools to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_saved', JSON.stringify(Array.from(savedToolIds)));
    } catch {
      // ignore
    }
  }, [savedToolIds]);

  // Sync compared tools to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_compare', JSON.stringify(Array.from(comparedToolIds)));
    } catch {
      // ignore
    }
  }, [comparedToolIds]);

  // Sync custom collections to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_customCols', JSON.stringify(customCollections));
    } catch {
      // ignore
    }
  }, [customCollections]);

  // Sync activeTab to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_active_tab', activeTab);
    } catch {
      // ignore
    }
  }, [activeTab]);

  // URL query parameter routing for ?tool= and ?compare=
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toolId = params.get('tool');
    if (toolId) {
      const found = tools.find((t) => t.id === toolId);
      if (found) {
        setActiveDrawerTool(found);
      }
    }
    const compareParam = params.get('compare');
    if (compareParam) {
      const ids = compareParam.split(',').filter(Boolean);
      setComparedToolIds(new Set(ids));
      setActiveTab('compare');
    }
  }, [tools]);

  // Toggle tool save
  const handleToggleSave = (toolId: string) => {
    const next = new Set(savedToolIds);
    const tool = tools.find((t) => t.id === toolId);
    if (next.has(toolId)) {
      next.delete(toolId);
      showToast(`Removed ${tool ? tool.name : 'tool'} from Workspace`);
    } else {
      next.add(toolId);
      showToast(`Saved ${tool ? tool.name : 'tool'} to Workspace`);
    }
    setSavedToolIds(next);
  };

  // Toggle tool compare
  const handleToggleCompare = (toolId: string) => {
    const next = new Set(comparedToolIds);
    const tool = tools.find((t) => t.id === toolId);
    if (next.has(toolId)) {
      next.delete(toolId);
      showToast(`Removed ${tool ? tool.name : 'tool'} from compare`);
    } else {
      if (next.size >= 5) {
        showToast('You can compare a maximum of 5 tools at once');
        return;
      }
      next.add(toolId);
      showToast(`Added ${tool ? tool.name : 'tool'} to compare`);
    }
    setComparedToolIds(next);
  };

  const handleClearCompare = () => {
    setComparedToolIds(new Set());
    showToast('Cleared comparison list');
  };

  // Create custom collection
  const handleCreateCollection = (newCol: CuratedCollection) => {
    setCustomCollections([newCol, ...customCollections]);
    showToast(`Collection "${newCol.title}" added to Workspace!`);
  };

  const handleDeleteCustomCollection = (colId: string) => {
    setCustomCollections(customCollections.filter((c) => c.id !== colId));
    showToast('Collection deleted');
  };





  // Selected tool objects for comparison
  const comparedToolsList = useMemo(() => {
    return Array.from(comparedToolIds)
      .map((id) => tools.find((t) => t.id === id))
      .filter(Boolean) as ToolItem[];
  }, [comparedToolIds, tools]);

  // Saved tool objects for Workspace
  const savedToolsList = useMemo(() => {
    return Array.from(savedToolIds)
      .map((id) => tools.find((t) => t.id === id))
      .filter(Boolean) as ToolItem[];
  }, [savedToolIds, tools]);

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        siteTheme === 'dark'
          ? 'dark bg-[#0A0E17] text-slate-100 selection:bg-indigo-500 selection:text-white'
          : 'bg-[#FEFCF8] text-[#12100E] selection:bg-[#FDE047] selection:text-[#12100E]'
      }`}
    >
      {/* 64px Sticky Top Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        compareCount={comparedToolIds.size}
        savedCount={savedToolIds.size}
        onOpenProfile={() => setIsProfileOpen(true)}
        userInitials={userProfile.initials}
        userAvatarUrl={userProfile.avatarUrl}
      />

      {/* Main Body Content based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* Hero Section with Fraunces Headline & Dropdown Search */}
            <HeroSearch
              searchQuery={searchQuery}
              onSearchChange={(q) => setSearchQuery(q)}
              onSearchSubmit={(q, appliedFilters) => {
                setSearchQuery(q);
                if (appliedFilters) {
                  setDiscoverFilters(appliedFilters);
                } else {
                  setDiscoverFilters({});
                }
                setActiveTab('discover');
                showToast(q ? `Searching for: "${q}"` : 'Exploring AI tools');
              }}
              onSelectTool={(tool) => setActiveDrawerTool(tool)}
              onApplyFilterTag={(tag) => {
                if (tag === 'Free') {
                  setSearchQuery('');
                  setDiscoverFilters({ pricingModel: 'free' });
                } else if (tag === 'Open Source') {
                  setSearchQuery('');
                  setDiscoverFilters({ apiSupport: ['Open Source'], pricingModel: 'opensource' });
                } else if (tag === 'API') {
                  setSearchQuery('');
                  setDiscoverFilters({ apiSupport: ['API Available'] });
                } else if (
                  tag === 'Coding' ||
                  tag === 'Image' ||
                  tag === 'Video' ||
                  tag === 'Writing' ||
                  tag === 'Research'
                ) {
                  setSearchQuery('');
                  setDiscoverFilters({ category: tag });
                } else {
                  setSearchQuery(tag);
                  setDiscoverFilters({});
                }
                setActiveTab('discover');
                showToast(`Filtered: ${tag}`);
              }}
              tools={tools}
            />

            {/* Trending This Week Section with Dropdown & 3-Column Tool Cards Grid */}
            <TrendingSection
              tools={tools}
              onSelectTool={(tool) => setActiveDrawerTool(tool)}
              savedToolIds={savedToolIds}
              onToggleSave={handleToggleSave}
              comparedToolIds={comparedToolIds}
              onToggleCompare={handleToggleCompare}
              onToast={showToast}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Curated Collections — 6 Predefined Fixed Collections */}
            <CuratedCollections
              collections={CURATED_COLLECTIONS}
              tools={tools}
              onOpenCreateModal={() => setIsCreateModalOpen(true)}
              onSelectTool={(tool) => setActiveDrawerTool(tool)}
              savedToolIds={savedToolIds}
              onToggleSaveTool={handleToggleSave}
              onSaveAllTools={(toolIds, collectionTitle) => {
                setSavedToolIds((prev) => {
                  const next = new Set(prev);
                  toolIds.forEach((id) => next.add(id));
                  return next;
                });
                showToast(`Saved all tools from "${collectionTitle}" to Workspace!`);
              }}
              onToast={showToast}
            />
          </>
        )}

        {activeTab === 'social' && (
          <SocialMediaView
            tools={tools}
            onSelectTool={(tool) => setActiveDrawerTool(tool)}
            currentUser={userProfile}
            onToast={showToast}
          />
        )}

        {activeTab === 'discover' && (
          <DiscoverView
            tools={tools}
            onSelectTool={(tool) => setActiveDrawerTool(tool)}
            savedToolIds={savedToolIds}
            onToggleSave={handleToggleSave}
            comparedToolIds={comparedToolIds}
            onToggleCompare={handleToggleCompare}
            initialSearchQuery={searchQuery}
            initialFilters={discoverFilters}
            onToast={showToast}
          />
        )}

        {activeTab === 'compare' && (
          <CompareView
            comparedTools={comparedToolsList}
            allTools={tools}
            onRemoveTool={handleToggleCompare}
            onAddTool={handleToggleCompare}
            onClearAll={handleClearCompare}
            onSelectTool={(tool) => setActiveDrawerTool(tool)}
            onToast={showToast}
          />
        )}

        {activeTab === 'workspace' && (
          <WorkspaceView
            savedTools={savedToolsList}
            customCollections={customCollections}
            allTools={tools}
            onSelectTool={(tool) => setActiveDrawerTool(tool)}
            onRemoveSaved={handleToggleSave}
            onAddSaved={handleToggleSave}
            onClearAllSaved={() => {
              setSavedToolIds(new Set());
              showToast('Cleared all saved tools');
            }}
            onOpenCreateCollection={() => setIsCreateModalOpen(true)}
            onSelectCollection={(col) => {
              showToast(`Stack: ${col.title} (${col.toolIds.length} tools)`);
            }}
            onDeleteCustomCollection={handleDeleteCustomCollection}
            onAddCustomCollection={handleCreateCollection}
            onUpdateCustomCollections={setCustomCollections}
            comparedToolIds={comparedToolIds}
            onToggleCompare={handleToggleCompare}
            onToast={showToast}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'pricing' && (
          <PricingView
            tools={tools}
            onSaveToWorkspace={handleToggleSave}
            savedToolIds={savedToolIds}
            onToast={showToast}
          />
        )}
      </main>

      {/* Floating Compare Sticky Bottom Bar */}
      {activeTab !== 'compare' && (
        <CompareBar
          comparedTools={comparedToolsList}
          onRemove={handleToggleCompare}
          onClear={handleClearCompare}
          onLaunchCompare={() => {
            setActiveTab('compare');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Right Slide-over Detail Drawer */}
      <ToolDetailDrawer
        tool={activeDrawerTool}
        onClose={() => setActiveDrawerTool(null)}
        isSaved={activeDrawerTool ? savedToolIds.has(activeDrawerTool.id) : false}
        onToggleSave={handleToggleSave}
        isCompared={activeDrawerTool ? comparedToolIds.has(activeDrawerTool.id) : false}
        onToggleCompare={handleToggleCompare}
        allTools={tools}
        onSelectAlternative={(tool) => setActiveDrawerTool(tool)}
        onToast={showToast}
      />

      {/* Create Custom Collection Modal */}
      <CreateCollectionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        tools={tools}
        onCreateCollection={handleCreateCollection}
      />

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={userProfile}
        onUpdateProfile={(updated) => setUserProfile(updated)}
        showToast={showToast}
        siteTheme={siteTheme}
        onToggleTheme={(theme) => setSiteTheme(theme)}
      />

      {/* Toast Notification Pill */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="rounded-full border border-[#DDD6C9] bg-[#12100E] px-4 py-2 text-xs font-semibold text-[#F5F0E8] shadow-2xl">
            {toastMessage}
          </div>
        </div>
      )}


    </div>
  );
}

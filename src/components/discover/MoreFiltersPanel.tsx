import React, { useState } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
  Layers,
  Search,
} from 'lucide-react';
import { SidebarFilterState } from './DiscoverSidebar';

interface MoreFiltersPanelProps {
  filters: SidebarFilterState;
  onFilterChange: (newFilters: SidebarFilterState) => void;
  onClose: () => void;
  filteredCount: number;
}

export const MoreFiltersPanel: React.FC<MoreFiltersPanelProps> = ({
  filters,
  onFilterChange,
  onClose,
  filteredCount,
}) => {
  const [useCaseSearch, setUseCaseSearch] = useState('');
  const [industrySearch, setIndustrySearch] = useState('');
  const [userTypeSearch, setUserTypeSearch] = useState('');

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    useCase: true,
    industry: true,
    userType: true,
    platform: true,
    capabilities: true,
    api: true,
    integrations: true,
    privacy: true,
    experience: true,
    verification: true,
  });

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleArrayItem = (key: keyof SidebarFilterState, item: string) => {
    const current = (filters[key] as string[]) || [];
    const next = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    onFilterChange({ ...filters, [key]: next });
  };

  const ALL_USE_CASES = [
    'Chat & LLMs',
    'Writing & Copywriting',
    'Image Generation',
    'Video Creation',
    'Code Generation',
    'Voice Synthesis',
    'Audio & Music',
    'Research & Citations',
    'Data Analysis',
    'Workflow Automation',
    'Presentations & Slides',
    'Marketing & SEO',
  ];

  const ALL_INDUSTRIES = [
    'Software & Tech',
    'Marketing & Advertising',
    'Education & Academics',
    'Healthcare & Medical',
    'Finance & Banking',
    'Media & Entertainment',
    'E-commerce & Retail',
    'Design & Creative',
    'Legal & Compliance',
    'Scientific Research',
  ];

  const ALL_USER_TYPES = [
    'Developers',
    'Designers',
    'Content Creators',
    'Researchers',
    'Students & Educators',
    'Product Managers',
    'Small Business Owners',
    'Enterprise Teams',
  ];

  const PLATFORMS = ['Web', 'Desktop', 'Mobile', 'Self-Hosted', 'Cloud'];

  const INPUT_CAPABILITIES = ['Text', 'Image', 'Audio', 'Video', 'Document', 'URL / Web'];
  const OUTPUT_CAPABILITIES = ['Text', 'Image', 'Audio', 'Video', 'Structured Data', 'Code'];

  const API_DEVELOPER = [
    'API Available',
    'SDK Available',
    'Open Source',
    'Self-Hosting',
    'Webhooks',
    'Function Calling',
  ];

  const INTEGRATIONS = [
    'Zapier',
    'Make',
    'Slack',
    'Notion',
    'Google Workspace',
    'Figma',
  ];

  const PRIVACY_SECURITY = [
    'Privacy Policy',
    'GDPR Compliant',
    'Data Retention Info',
    'Data Not Used for Training',
    'SOC 2',
    'Self-Hosting',
  ];

  const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'No-Code', 'Low-Code'];

  const VERIFICATION_ITEMS = [
    'Verified Tools',
    'Commercial Use Terms',
    'Free Plan Available',
    'Pricing Info Available',
    'Recently Updated',
  ];

  return (
    <div className="w-full rounded-2xl border border-[#DDD6C9] bg-white text-[#12100E] shadow-xl overflow-hidden animate-in fade-in duration-150">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD6C9] bg-[#FDFBF7]">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-[#12100E]" />
          <h2 className="text-sm font-bold tracking-wide text-[#12100E] uppercase">
            More Filters
          </h2>
          <span className="rounded-full bg-[#EFEAE1] px-2.5 py-0.5 text-[10px] font-semibold text-[#665E55] border border-[#DDD6C9]">
            15+ options ⌵
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-[#8C8275] hover:text-[#12100E] hover:bg-[#F5F0E8] transition cursor-pointer"
          title="Close filters"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Grid of Sections */}
      <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
        {/* 1. Task / Use Case */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <button
            type="button"
            onClick={() => toggleSection('useCase')}
            className="w-full flex items-center justify-between text-xs font-bold text-[#12100E] hover:text-black transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Task / Use Case</span>
            </span>
            <div className="flex items-center gap-1.5 text-[#8C8275] text-[11px]">
              <span>All ({ALL_USE_CASES.length})</span>
              {expandedSections.useCase ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </div>
          </button>

          {expandedSections.useCase && (
            <div className="space-y-2 pt-1">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8275]" />
                <input
                  type="text"
                  placeholder="Select use cases..."
                  value={useCaseSearch}
                  onChange={(e) => setUseCaseSearch(e.target.value)}
                  className="w-full rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] py-1.5 pl-8 pr-3 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {ALL_USE_CASES.filter((u) =>
                  u.toLowerCase().includes(useCaseSearch.toLowerCase())
                ).map((item) => {
                  const isChecked = filters.tasks.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                        isChecked
                          ? 'border-[#12100E] bg-[#12100E]/5 text-[#12100E] font-semibold'
                          : 'border-[#DDD6C9] bg-[#FDFBF7] text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleArrayItem('tasks', item)}
                        className="rounded accent-[#12100E] h-3.5 w-3.5"
                      />
                      <span className="truncate">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 2. Industry / Domain */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <button
            type="button"
            onClick={() => toggleSection('industry')}
            className="w-full flex items-center justify-between text-xs font-bold text-[#12100E] hover:text-black transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Industry / Domain</span>
            </span>
            <div className="flex items-center gap-1.5 text-[#8C8275] text-[11px]">
              <span>All ({ALL_INDUSTRIES.length})</span>
              {expandedSections.industry ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </div>
          </button>

          {expandedSections.industry && (
            <div className="space-y-2 pt-1">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8275]" />
                <input
                  type="text"
                  placeholder="Select industries..."
                  value={industrySearch}
                  onChange={(e) => setIndustrySearch(e.target.value)}
                  className="w-full rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] py-1.5 pl-8 pr-3 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {ALL_INDUSTRIES.filter((u) =>
                  u.toLowerCase().includes(industrySearch.toLowerCase())
                ).map((item) => {
                  const isChecked = filters.industries.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                        isChecked
                          ? 'border-[#12100E] bg-[#12100E]/5 text-[#12100E] font-semibold'
                          : 'border-[#DDD6C9] bg-[#FDFBF7] text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleArrayItem('industries', item)}
                        className="rounded accent-[#12100E] h-3.5 w-3.5"
                      />
                      <span className="truncate">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 3. Best For / User Type */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <button
            type="button"
            onClick={() => toggleSection('userType')}
            className="w-full flex items-center justify-between text-xs font-bold text-[#12100E] hover:text-black transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Best For / User Type</span>
            </span>
            <div className="flex items-center gap-1.5 text-[#8C8275] text-[11px]">
              <span>All ({ALL_USER_TYPES.length})</span>
              {expandedSections.userType ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </div>
          </button>

          {expandedSections.userType && (
            <div className="space-y-2 pt-1">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8275]" />
                <input
                  type="text"
                  placeholder="Select user types..."
                  value={userTypeSearch}
                  onChange={(e) => setUserTypeSearch(e.target.value)}
                  className="w-full rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] py-1.5 pl-8 pr-3 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {ALL_USER_TYPES.filter((u) =>
                  u.toLowerCase().includes(userTypeSearch.toLowerCase())
                ).map((item) => {
                  const isChecked = filters.userTypes.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                        isChecked
                          ? 'border-[#12100E] bg-[#12100E]/5 text-[#12100E] font-semibold'
                          : 'border-[#DDD6C9] bg-[#FDFBF7] text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleArrayItem('userTypes', item)}
                        className="rounded accent-[#12100E] h-3.5 w-3.5"
                      />
                      <span className="truncate">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 4. Deployment / Platform */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Deployment / Platform</span>
            <span className="text-[#8C8275] text-[11px]">All ({PLATFORMS.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {PLATFORMS.map((platform) => {
              const isChecked = filters.platforms.includes(platform);
              return (
                <label
                  key={platform}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('platforms', platform)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{platform}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 5. Input & Output Capabilities */}
        <div className="space-y-3 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Input &amp; Output Capabilities</span>
            <span className="text-[#8C8275] text-[11px]">All (12) ⌵</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FDFBF7] border border-[#DDD6C9] rounded-xl p-4">
            {/* Input Column */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275] block border-b border-[#DDD6C9] pb-1">
                Input
              </span>
              <div className="space-y-2 text-xs">
                {INPUT_CAPABILITIES.map((cap) => {
                  const isChecked = filters.multimodalInputs.includes(cap);
                  return (
                    <label
                      key={`in_${cap}`}
                      className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleArrayItem('multimodalInputs', cap)}
                        className="rounded accent-[#12100E] h-3.5 w-3.5"
                      />
                      <span>{cap}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Output Column */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275] block border-b border-[#DDD6C9] pb-1">
                Output
              </span>
              <div className="space-y-2 text-xs">
                {OUTPUT_CAPABILITIES.map((cap) => {
                  const isChecked = filters.multimodalInputs.includes(`Out:${cap}`);
                  return (
                    <label
                      key={`out_${cap}`}
                      className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleArrayItem('multimodalInputs', `Out:${cap}`)}
                        className="rounded accent-[#12100E] h-3.5 w-3.5"
                      />
                      <span>{cap}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 6. API & Developer Support */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>&lt;/&gt; API &amp; Developer Support</span>
            <span className="text-[#8C8275] text-[11px]">All ({API_DEVELOPER.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {API_DEVELOPER.map((item) => {
              const isChecked = filters.apiSupport.includes(item);
              return (
                <label
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('apiSupport', item)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 7. Integrations */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Integrations</span>
            <span className="text-[#8C8275] text-[11px]">All ({INTEGRATIONS.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {INTEGRATIONS.map((item) => {
              const isChecked = filters.integrations.includes(item);
              return (
                <label
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('integrations', item)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 8. Privacy & Security */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Privacy &amp; Security</span>
            <span className="text-[#8C8275] text-[11px]">All ({PRIVACY_SECURITY.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PRIVACY_SECURITY.map((item) => {
              const isChecked = filters.privacy.includes(item);
              return (
                <label
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('privacy', item)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 9. Experience Level */}
        <div className="space-y-2.5 border-b border-[#DDD6C9]/60 pb-5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Experience Level</span>
            <span className="text-[#8C8275] text-[11px]">All ({EXPERIENCE_LEVELS.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {EXPERIENCE_LEVELS.map((item) => {
              const isChecked = filters.experienceLevel.includes(item);
              return (
                <label
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('experienceLevel', item)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* 10. Availability & Verification */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#12100E]">
            <span>Availability &amp; Verification</span>
            <span className="text-[#8C8275] text-[11px]">All ({VERIFICATION_ITEMS.length}) ⌵</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {VERIFICATION_ITEMS.map((item) => {
              const isChecked = filters.verification.includes(item);
              return (
                <label
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#665E55] hover:text-[#12100E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleArrayItem('verification', item)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="p-4 bg-[#FDFBF7] border-t border-[#DDD6C9] flex items-center justify-between">
        <span className="text-xs text-[#665E55]">
          Showing {filteredCount} matching AI tools
        </span>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 rounded-xl bg-[#12100E] hover:bg-black px-6 py-2.5 text-xs font-bold text-white shadow-xs transition cursor-pointer"
        >
          <span>Apply Filters ({filteredCount})</span>
          <span>&gt;</span>
        </button>
      </div>
    </div>
  );
};

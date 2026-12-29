import React from 'react';

export type NavTab =
  | 'home'
  | 'social'
  | 'discover'
  | 'compare'
  | 'pricing'
  | 'workspace';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  compareCount: number;
  savedCount: number;
  onOpenProfile?: () => void;
  userInitials?: string;
  userAvatarUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  compareCount,
  savedCount,
  onOpenProfile,
  userInitials = 'AK',
  userAvatarUrl,
}) => {
  const navItems: { id: NavTab; label: string; badge?: number }[] = [
    { id: 'home', label: 'Home' },
    { id: 'social', label: 'Social Media' },
    { id: 'discover', label: 'Discover' },
    { id: 'compare', label: 'Compare', badge: compareCount > 0 ? compareCount : undefined },
    { id: 'pricing', label: 'Price Calculator' },
    { id: 'workspace', label: 'Workspace', badge: savedCount > 0 ? savedCount : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#DDD6C9] bg-[#F5F0E8]/90 backdrop-blur-md text-[#12100E] transition-all">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 text-left focus:outline-hidden group cursor-pointer"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-purple-400/50 shadow-sm bg-white overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-11-04_at_9.57.13_PM_798405e1.jpeg`}
                alt="MindWash AI Logo"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-[#12100E]">
                MindWash <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">AI</span>
              </span>
            </div>
          </button>
        </div>

        {/* Center: Navigation Pills */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#12100E] text-[#F5F0E8] shadow-xs'
                    : 'text-[#665E55] hover:bg-[#EAE4D9] hover:text-[#12100E]'
                }`}
              >
                {item.label}
                {item.badge !== undefined && (
                  <span
                    className={`ml-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                      isActive
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-[#DDD6C9] text-stone-900'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: User Avatar */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenProfile}
            title={`User Profile: ${userInitials} (Click to view & edit)`}
            aria-label="Open User Profile"
            className="header-avatar-btn flex h-8 w-8 items-center justify-center rounded-full bg-[#12100E] text-[11px] font-bold text-white shadow-xs ring-1 ring-[#DDD6C9] cursor-pointer hover:ring-[#12100E] transition-all hover:scale-105 overflow-hidden"
          >
            {userAvatarUrl ? (
              <img
                src={userAvatarUrl}
                alt={userInitials}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span>{userInitials}</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav row */}
      <div className="flex border-t border-[#DDD6C9]/60 px-4 py-1.5 overflow-x-auto md:hidden bg-[#F5F0E8]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer ${
              activeTab === item.id
                ? 'bg-[#12100E] text-white'
                : 'text-[#665E55]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};

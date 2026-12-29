import React, { useState, useEffect } from 'react';
import {
  X,
  Edit3,
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  Briefcase,
  Globe,
  ShieldCheck,
  Camera,
  Target,
  Sparkles,
  Save,
  RotateCcw,
  Sun,
  Moon,
  Shield,
  Key,
  Smartphone,
  Eye,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Lock,
  CheckCircle2,
  FileText,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import {
  UserProfileData,
  saveUserProfile,
  computeInitials,
} from '../data/userProfileData';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileData;
  onUpdateProfile: (updated: UserProfileData) => void;
  showToast?: (msg: string) => void;
  siteTheme: 'light' | 'dark';
  onToggleTheme: (theme: 'light' | 'dark') => void;
}

type ProfileView = 'main' | 'edit' | 'security' | 'notifications' | 'help';

const PRESET_AVATARS = [
  { id: 'initials', label: 'Initials Monogram', url: '' },
  { id: 'cyber1', label: 'Cyber Engineer', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80' },
  { id: 'cyber2', label: 'Minimalist Tech', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80' },
  { id: 'cyber3', label: 'Product Architect', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&h=256&q=80' },
];

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  showToast,
  siteTheme,
  onToggleTheme,
}) => {
  const isDark = siteTheme === 'dark';

  const [currentView, setCurrentView] = useState<ProfileView>('main');
  const [activeEditTab, setActiveEditTab] = useState<'info' | 'professional' | 'preferences'>('info');

  const [formData, setFormData] = useState<UserProfileData>(profile);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (currentView !== 'main') {
          setCurrentView('main');
          setShowLogoutConfirm(false);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentView, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.username.trim()) errs.username = 'Username is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setIsSaving(true);
    setTimeout(() => {
      const updated: UserProfileData = {
        ...formData,
        initials: computeInitials(formData.fullName),
      };
      saveUserProfile(updated);
      onUpdateProfile(updated);
      setIsSaving(false);
      setCurrentView('main');
      if (showToast) showToast('Profile updated successfully!');
    }, 400);
  };

  const handleLogout = () => {
    if (showToast) showToast('Logged out of MindWash AI successfully.');
    setShowLogoutConfirm(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => {
          if (currentView === 'main') onClose();
          else setCurrentView('main');
        }}
      />

      {/* Main Container */}
      <div
        className={`relative w-full max-w-3xl my-6 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border transition-colors duration-200 ${
          isDark
            ? 'bg-[#0B0F17] text-slate-100 border-slate-800'
            : 'bg-[#FEFCF8] text-[#12100E] border-[#DDD6C9]'
        }`}
      >
        {/* Top Header */}
        <div
          className={`flex items-center justify-between px-6 py-4 border-b shrink-0 transition-colors ${
            isDark ? 'bg-[#0F172A]/90 border-slate-800' : 'bg-[#FAF7F2] border-[#EAE4D9]'
          }`}
        >
          <div className="flex items-center gap-3">
            {currentView !== 'main' && (
              <button
                type="button"
                onClick={() => setCurrentView('main')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  isDark ? 'text-slate-300 hover:bg-slate-800' : 'text-[#12100E] hover:bg-[#EAE4D9]'
                }`}
                title="Back to Settings"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}

            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs border ${
                isDark
                  ? 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30'
                  : 'bg-[#12100E] text-white border-[#12100E]'
              }`}
            >
              {currentView === 'edit' ? (
                <Edit3 className="h-4 w-4" />
              ) : currentView === 'security' ? (
                <Shield className="h-4 w-4" />
              ) : currentView === 'notifications' ? (
                <Bell className="h-4 w-4" />
              ) : currentView === 'help' ? (
                <HelpCircle className="h-4 w-4" />
              ) : (
                <User className="h-4 w-4" />
              )}
            </div>
            <div>
              <h2 className={`text-base font-bold tracking-tight font-serif-heading ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                {currentView === 'edit'
                  ? 'Edit Profile & Preferences'
                  : currentView === 'security'
                  ? 'Account Security & Sessions'
                  : currentView === 'notifications'
                  ? 'Notification Preferences'
                  : currentView === 'help'
                  ? 'Help & Support Center'
                  : 'Account & Settings Center'}
              </h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                {currentView === 'main'
                  ? 'Manage your personal identity, security, and app preferences'
                  : 'Update your account configuration'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-[#8C8275] hover:text-[#12100E] hover:bg-[#EAE4D9]'
            }`}
            title="Close (Esc)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* ================= 1. MAIN ACCOUNT & SETTINGS CENTER ================= */}
          {currentView === 'main' && (
            <div className="space-y-6">
              {/* Profile Header Card with Blue-Purple Gradient */}
              <div className="relative rounded-2xl overflow-hidden border border-indigo-500/30 shadow-lg bg-gradient-to-r from-indigo-950/90 via-purple-950/60 to-slate-900/90 p-6 sm:p-8 text-white">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
                
                <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="h-24 w-24 rounded-full ring-4 ring-indigo-500/30 shadow-xl flex items-center justify-center text-3xl font-bold bg-gradient-to-br from-indigo-600 to-purple-800 text-white overflow-hidden">
                      {profile.avatarUrl ? (
                        <img
                          src={profile.avatarUrl}
                          alt={profile.fullName}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span>{profile.initials || computeInitials(profile.fullName)}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setCurrentView('edit')}
                      className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-md ring-2 ring-slate-900 transition-transform hover:scale-110 cursor-pointer"
                      title="Edit Profile"
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                            {profile.fullName}
                          </h1>
                          <span className="text-xs text-indigo-200 font-medium">
                            @{profile.username || 'alexkim_ai'}
                          </span>
                          {profile.isVerified && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>Verified Pro</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-indigo-100/80 mt-1">
                          <span className="font-semibold text-indigo-300">{profile.role}</span>
                          {profile.location && (
                            <>
                              <span>·</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-amber-400" />
                                {profile.location}
                              </span>
                            </>
                          )}
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-indigo-300" />
                            Joined January 2024
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setCurrentView('edit')}
                        className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit Profile</span>
                      </button>
                    </div>

                    {profile.bio && (
                      <p className="text-xs text-slate-200 leading-relaxed max-w-xl">
                        {profile.bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Five Clean Settings Cards */}
              <div className="space-y-3">
                <h3 className={`text-xs font-bold uppercase tracking-wider px-1 ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Account & System Settings
                </h3>

                <div className={`rounded-2xl border divide-y ${isDark ? 'bg-slate-900/60 border-slate-800 divide-slate-800' : 'bg-white border-[#DDD6C9] divide-[#EAE4D9]'}`}>
                  {/* Card A: Personal Information */}
                  <button
                    type="button"
                    onClick={() => setCurrentView('edit')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors cursor-pointer group ${isDark ? 'hover:bg-slate-800/70' : 'hover:bg-[#FAF7F2]'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isDark ? 'bg-indigo-600/20 text-indigo-400' : 'bg-[#FAF7F2] text-[#12100E]'}`}>
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <div className={`text-xs font-bold group-hover:text-indigo-400 transition-colors ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                          Personal Information
                        </div>
                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                          Update name, email address, phone, avatar picture, and bio
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isDark ? 'text-slate-500' : 'text-[#8C8275]'}`} />
                  </button>

                  {/* Card B: Account Security */}
                  <button
                    type="button"
                    onClick={() => setCurrentView('security')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors cursor-pointer group ${isDark ? 'hover:bg-slate-800/70' : 'hover:bg-[#FAF7F2]'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isDark ? 'bg-emerald-600/20 text-emerald-400' : 'bg-[#FAF7F2] text-[#12100E]'}`}>
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <div className={`text-xs font-bold group-hover:text-emerald-400 transition-colors ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                          Account Security
                        </div>
                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                          Password management, active login sessions, and 2FA credentials
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isDark ? 'text-slate-500' : 'text-[#8C8275]'}`} />
                  </button>

                  {/* Card C: Appearance & Preferences */}
                  <button
                    type="button"
                    onClick={() => onToggleTheme(isDark ? 'light' : 'dark')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors cursor-pointer group ${isDark ? 'hover:bg-slate-800/70' : 'hover:bg-[#FAF7F2]'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isDark ? 'bg-amber-600/20 text-amber-400' : 'bg-[#FAF7F2] text-[#12100E]'}`}>
                        {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className={`text-xs font-bold group-hover:text-amber-500 transition-colors ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                          Appearance & Preferences
                        </div>
                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                          Current Theme: {isDark ? 'Dark Mode' : 'Light Mode'} (Click to toggle)
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg border ${isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-[#F5F0E8] text-[#12100E] border-[#DDD6C9]'}`}>
                      Toggle
                    </span>
                  </button>

                  {/* Card D: Notifications */}
                  <button
                    type="button"
                    onClick={() => setCurrentView('notifications')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors cursor-pointer group ${isDark ? 'hover:bg-slate-800/70' : 'hover:bg-[#FAF7F2]'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isDark ? 'bg-purple-600/20 text-purple-400' : 'bg-[#FAF7F2] text-[#12100E]'}`}>
                        <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <div className={`text-xs font-bold group-hover:text-purple-400 transition-colors ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                          Notifications
                        </div>
                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                          Configure in-app alerts, security warnings, and product update digests
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isDark ? 'text-slate-500' : 'text-[#8C8275]'}`} />
                  </button>

                  {/* Card E: Help & Support */}
                  <button
                    type="button"
                    onClick={() => setCurrentView('help')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors cursor-pointer group ${isDark ? 'hover:bg-slate-800/70' : 'hover:bg-[#FAF7F2]'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-[#FAF7F2] text-[#12100E]'}`}>
                        <HelpCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <div className={`text-xs font-bold group-hover:text-blue-400 transition-colors ${isDark ? 'text-white' : 'text-[#12100E]'}`}>
                          Help & Support
                        </div>
                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>
                          Access FAQs, documentation, report a problem, or contact support
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isDark ? 'text-slate-500' : 'text-[#8C8275]'}`} />
                  </button>
                </div>
              </div>

              {/* Logout Button */}
              <div className="pt-2">
                {!showLogoutConfirm ? (
                  <button
                    type="button"
                    onClick={() => setShowLogoutConfirm(true)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      isDark
                        ? 'border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/60'
                        : 'border-rose-300 text-rose-600 hover:bg-rose-50 hover:border-rose-400'
                    }`}
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out of MindWash AI</span>
                  </button>
                ) : (
                  <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${isDark ? 'bg-rose-950/20 border-rose-500/40 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
                    <div className="flex items-center gap-2.5">
                      <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
                      <span className="text-xs font-medium">Are you sure you want to log out of your session?</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowLogoutConfirm(false)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-white text-[#12100E] border-[#DDD6C9]'}`}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white shadow-xs"
                      >
                        Confirm Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= 2. EDIT PROFILE VIEW ================= */}
          {currentView === 'edit' && (
            <div className="space-y-6">
              {/* Tabs for Edit */}
              <div className={`flex border-b gap-4 ${isDark ? 'border-slate-800' : 'border-[#EAE4D9]'}`}>
                {[
                  { id: 'info', label: '1. Personal Information' },
                  { id: 'professional', label: '2. Professional Info' },
                  { id: 'preferences', label: '3. Preferences' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveEditTab(tab.id as any)}
                    className={`pb-3 text-xs font-bold tracking-wide transition-colors cursor-pointer border-b-2 ${
                      activeEditTab === tab.id
                        ? isDark ? 'border-indigo-500 text-indigo-400' : 'border-[#12100E] text-[#12100E]'
                        : isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-[#8C8275] hover:text-[#12100E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeEditTab === 'info' && (
                <div className="space-y-4">
                  <div>
                    <label className={`block text-xs font-semibold mb-2 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                      Profile Picture Preset or Image URL
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                      {PRESET_AVATARS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, avatarUrl: preset.url })}
                          className={`p-2.5 rounded-xl border text-xs font-semibold text-center cursor-pointer transition-all ${
                            formData.avatarUrl === preset.url
                              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
                              : isDark ? 'border-slate-800 bg-slate-900 text-slate-300' : 'border-[#DDD6C9] bg-white text-[#665E55]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="url"
                      placeholder="Or paste custom image URL..."
                      value={formData.avatarUrl}
                      onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                        isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                      } focus:outline-hidden`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          errors.fullName ? 'border-rose-500' : isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                      {errors.fullName && <span className="text-[10px] text-rose-500 mt-1 block">{errors.fullName}</span>}
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Username *
                      </label>
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value.replace(/^@/, '') })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          errors.username ? 'border-rose-500' : isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                      {errors.username && <span className="text-[10px] text-rose-500 mt-1 block">{errors.username}</span>}
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          errors.email ? 'border-rose-500' : isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-rose-500 mt-1 block">{errors.email}</span>}
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Phone Number
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Location
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                      Short Bio
                    </label>
                    <textarea
                      rows={3}
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                        isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                      }`}
                    />
                  </div>
                </div>
              )}

              {activeEditTab === 'professional' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Professional Title
                      </label>
                      <input
                        type="text"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Industry
                      </label>
                      <input
                        type="text"
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Experience Level
                      </label>
                      <input
                        type="text"
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Work Preference
                      </label>
                      <input
                        type="text"
                        value={formData.workType}
                        onChange={(e) => setFormData({ ...formData, workType: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeEditTab === 'preferences' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Language
                      </label>
                      <input
                        type="text"
                        value={formData.language}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#12100E]'}`}>
                        Time Zone
                      </label>
                      <input
                        type="text"
                        value={formData.timezone}
                        onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs rounded-xl border transition-all ${
                          isDark ? 'border-slate-700 bg-slate-900 text-white' : 'border-[#DDD6C9] bg-white text-[#12100E]'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Action Bar */}
              <div className={`flex items-center justify-end gap-3 pt-4 border-t ${isDark ? 'border-slate-800' : 'border-[#EAE4D9]'}`}>
                <button
                  type="button"
                  onClick={() => setCurrentView('main')}
                  disabled={isSaving}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-[#F5F0E8] text-[#12100E] border-[#DDD6C9]'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Cancel</span>
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          )}

          {/* ================= 3. SECURITY VIEW ================= */}
          {currentView === 'security' && (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#DDD6C9]'}`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Password & Authentication
                </h3>
                <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-[#665E55]'}`}>
                  Manage your account credentials and multi-factor authentication.
                </p>
                <button
                  type="button"
                  onClick={() => showToast?.('Password reset instructions sent to your email.')}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs"
                >
                  Change Password
                </button>
              </div>

              <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#DDD6C9]'}`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Connected Accounts
                </h3>
                <div className="flex items-center justify-between text-xs py-2 border-b border-slate-800/40">
                  <span className="font-medium">GitHub Account (@{profile.username || 'alexkim_ai'})</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Connected</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2">
                  <span className="font-medium">Google Account ({profile.email})</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Connected</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#DDD6C9]'}`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Active Login Sessions
                </h3>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold">Current Browser Session</div>
                    <div className={isDark ? 'text-slate-400' : 'text-[#8C8275]'}>IP: 192.168.1.1 · Secure Preview Environment</div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">Active Now</span>
                </div>
              </div>
            </div>
          )}

          {/* ================= 4. NOTIFICATIONS VIEW ================= */}
          {currentView === 'notifications' && (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#DDD6C9]'}`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Notification Preferences
                </h3>
                {[
                  { title: 'In-App Alerts', desc: 'Real-time comparison and tool update notifications', defaultOn: true },
                  { title: 'Email Digests', desc: 'Weekly AI tool trend reports and curated collections', defaultOn: true },
                  { title: 'Security Alerts', desc: 'Login notifications and critical security updates', defaultOn: true },
                  { title: 'Product Updates', desc: 'New feature releases and AI model benchmarks', defaultOn: false },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-800/30 last:border-0">
                    <div>
                      <div className={`text-xs font-bold ${isDark ? 'text-white' : 'text-[#12100E]'}`}>{item.title}</div>
                      <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#665E55]'}`}>{item.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={item.defaultOn}
                      onChange={() => showToast?.(`Updated ${item.title} preference`)}
                      className="h-4 w-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= 5. HELP & SUPPORT VIEW ================= */}
          {currentView === 'help' && (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#DDD6C9]'}`}>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-[#D97706]'}`}>
                  Help Center & Resources
                </h3>
                <div className="space-y-2 text-xs">
                  <a href="#faq" onClick={(e) => { e.preventDefault(); showToast?.('Opening MindWash AI Documentation'); }} className="block p-2 rounded-lg hover:bg-slate-800/50 transition-colors font-medium">
                    📖 MindWash AI User Guide & Documentation
                  </a>
                  <a href="#support" onClick={(e) => { e.preventDefault(); showToast?.('Support ticket created: support@mindwash.ai'); }} className="block p-2 rounded-lg hover:bg-slate-800/50 transition-colors font-medium">
                    ✉️ Contact Support Team (support@mindwash.ai)
                  </a>
                  <a href="#terms" onClick={(e) => { e.preventDefault(); showToast?.('Showing Terms and Conditions'); }} className="block p-2 rounded-lg hover:bg-slate-800/50 transition-colors font-medium">
                    ⚖️ Terms and Conditions
                  </a>
                  <a href="#privacy" onClick={(e) => { e.preventDefault(); showToast?.('Showing Privacy Policy'); }} className="block p-2 rounded-lg hover:bg-slate-800/50 transition-colors font-medium">
                    🔒 Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

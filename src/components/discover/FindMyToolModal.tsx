import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  X,
  Plus,
  FileText,
  Search,
  Code2,
  Image as ImageIcon,
  Video,
  Mic,
  BarChart3,
  Presentation,
  Cpu,
  Megaphone,
  GraduationCap,
  Briefcase,
  Building2,
  UserCheck,
  Palette,
  ShieldCheck,
  Zap,
  Target,
  BookOpen,
  Layers,
  Tag,
  Coins,
  ChevronDown,
  ChevronUp,
  Info,
  ArrowRight,
} from 'lucide-react';

export interface QuestionnaireAnswers {
  tasks: string[];
  userTypes: string[];
  budget: 'free' | 'budget' | 'flexible' | 'enterprise' | '';
  priorities: string[];
  technical: {
    apiAccess: boolean;
    openSource: boolean;
    worksWithDocuments: boolean;
    multimodalInput: boolean;
    commercialUse: boolean;
    selfHosted: boolean;
  };
}

interface FindMyToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  answers: QuestionnaireAnswers;
  onSaveAnswers: (newAnswers: QuestionnaireAnswers) => void;
  onResetAnswers: () => void;
  customTasks: string[];
  onAddCustomTask: (task: string) => void;
  customUserTypes: string[];
  onAddCustomUserType: (userType: string) => void;
  customPriorities: string[];
  onAddCustomPriority: (priority: string) => void;
}

export const FindMyToolModal: React.FC<FindMyToolModalProps> = ({
  isOpen,
  onClose,
  answers,
  onSaveAnswers,
  onResetAnswers,
  customTasks,
  onAddCustomTask,
  customUserTypes,
  onAddCustomUserType,
  customPriorities,
  onAddCustomPriority,
}) => {
  const [localAnswers, setLocalAnswers] = useState<QuestionnaireAnswers>(answers);
  const [isTechOpen, setIsTechOpen] = useState(false);

  // Sync state whenever answers change or modal is opened
  useEffect(() => {
    setLocalAnswers(answers);
  }, [answers, isOpen]);

  // Inline custom input states
  const [activeCustomPrompt, setActiveCustomPrompt] = useState<'task' | 'userType' | 'priority' | null>(null);
  const [customInputValue, setCustomInputValue] = useState('');

  if (!isOpen) return null;

  // 1. Task Predefined Options
  const BASE_TASKS = [
    { id: 'Write & Content', label: 'Write & Content', icon: FileText },
    { id: 'Research & Search', label: 'Research & Search', icon: Search },
    { id: 'Code & Software', label: 'Code & Software', icon: Code2 },
    { id: 'Generate Images', label: 'Generate Images', icon: ImageIcon },
    { id: 'Generate Video', label: 'Generate Video', icon: Video },
    { id: 'Voice & Music', label: 'Voice & Music', icon: Mic },
    { id: 'Data Analysis', label: 'Data Analysis', icon: BarChart3 },
    { id: 'Presentations', label: 'Presentations', icon: Presentation },
    { id: 'Workflow Automation', label: 'Workflow Automation', icon: Cpu },
    { id: 'Marketing & SEO', label: 'Marketing & SEO', icon: Megaphone },
    { id: 'Learning & Education', label: 'Learning & Education', icon: GraduationCap },
  ];

  // 2. User Types Predefined Options
  const BASE_USER_TYPES = [
    { id: 'Student', label: 'Student', icon: GraduationCap },
    { id: 'Developer', label: 'Developer', icon: Code2 },
    { id: 'Researcher', label: 'Researcher', icon: Search },
    { id: 'Creator', label: 'Creator', icon: Palette },
    { id: 'Business', label: 'Business', icon: Briefcase },
    { id: 'Enterprise', label: 'Enterprise', icon: Building2 },
    { id: 'Everyday User', label: 'Everyday User', icon: UserCheck },
  ];

  // 3. Priorities Predefined Options
  const BASE_PRIORITIES = [
    { id: 'Accuracy', label: 'Accuracy', icon: Target },
    { id: 'Speed', label: 'Speed', icon: Zap },
    { id: 'Easy to use', label: 'Easy to use', icon: UserCheck },
    { id: 'Privacy', label: 'Privacy', icon: ShieldCheck },
    { id: 'Research quality', label: 'Research quality', icon: BookOpen },
    { id: 'Automation', label: 'Automation', icon: Cpu },
    { id: 'Creative control', label: 'Creative control', icon: Palette },
    { id: 'Integrations', label: 'Integrations', icon: Layers },
  ];

  // FIFO Handler for Tasks (Max 3)
  const handleToggleTask = (taskName: string) => {
    setLocalAnswers((prev) => {
      const exists = prev.tasks.includes(taskName);
      if (exists) {
        return { ...prev, tasks: prev.tasks.filter((t) => t !== taskName) };
      }
      if (prev.tasks.length >= 3) {
        const updated = [...prev.tasks.slice(1), taskName];
        return { ...prev, tasks: updated };
      }
      return { ...prev, tasks: [...prev.tasks, taskName] };
    });
  };

  // FIFO Handler for User Types (Max 2)
  const handleToggleUserType = (utName: string) => {
    setLocalAnswers((prev) => {
      const exists = prev.userTypes.includes(utName);
      if (exists) {
        return { ...prev, userTypes: prev.userTypes.filter((u) => u !== utName) };
      }
      if (prev.userTypes.length >= 2) {
        const updated = [...prev.userTypes.slice(1), utName];
        return { ...prev, userTypes: updated };
      }
      return { ...prev, userTypes: [...prev.userTypes, utName] };
    });
  };

  // FIFO Handler for Priorities (Max 3)
  const handleTogglePriority = (pName: string) => {
    setLocalAnswers((prev) => {
      const exists = prev.priorities.includes(pName);
      if (exists) {
        return { ...prev, priorities: prev.priorities.filter((p) => p !== pName) };
      }
      if (prev.priorities.length >= 3) {
        const updated = [...prev.priorities.slice(1), pName];
        return { ...prev, priorities: updated };
      }
      return { ...prev, priorities: [...prev.priorities, pName] };
    });
  };

  const handleAddCustom = () => {
    const val = customInputValue.trim();
    if (!val) return;

    if (activeCustomPrompt === 'task') {
      onAddCustomTask(val);
      handleToggleTask(val);
    } else if (activeCustomPrompt === 'userType') {
      onAddCustomUserType(val);
      handleToggleUserType(val);
    } else if (activeCustomPrompt === 'priority') {
      onAddCustomPriority(val);
      handleTogglePriority(val);
    }

    setCustomInputValue('');
    setActiveCustomPrompt(null);
  };

  const calculateStep = () => {
    let completed = 0;
    if (localAnswers.tasks.length > 0) completed++;
    if (localAnswers.userTypes.length > 0) completed++;
    if (localAnswers.budget !== '') completed++;
    if (localAnswers.priorities.length > 0) completed++;
    return Math.max(1, Math.min(4, completed + 1));
  };

  const handleApply = () => {
    onSaveAnswers(localAnswers);
    onClose();
  };

  const handleReset = () => {
    onResetAnswers();
    setLocalAnswers({
      tasks: [],
      userTypes: [],
      budget: '',
      priorities: [],
      technical: {
        apiAccess: false,
        openSource: false,
        worksWithDocuments: false,
        multimodalInput: false,
        commercialUse: false,
        selfHosted: false,
      },
    });
  };

  const allTaskOptions = [
    ...BASE_TASKS,
    ...customTasks.map((ct) => ({ id: ct, label: ct, icon: Sparkles })),
  ];

  const allUserTypeOptions = [
    ...BASE_USER_TYPES,
    ...customUserTypes.map((cu) => ({ id: cu, label: cu, icon: Sparkles })),
  ];

  const allPriorityOptions = [
    ...BASE_PRIORITIES,
    ...customPriorities.map((cp) => ({ id: cp, label: cp, icon: Sparkles })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-[#DDD6C9] bg-white text-[#12100E] shadow-2xl overflow-hidden my-auto">
        {/* Top Progress Bar */}
        <div className="w-full bg-[#F5F0E8] h-1 relative">
          <div
            className="bg-[#12100E] h-1 transition-all duration-300"
            style={{ width: `${(calculateStep() / 4) * 100}%` }}
          />
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-[#DDD6C9] bg-[#FDFBF7]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#12100E] text-white shadow-2xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#12100E] flex items-center gap-2">
                Find My Tool
              </h2>
              <p className="text-xs text-[#665E55]">
                Personalized recommendations • Based on your needs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold text-[#8C8275] uppercase tracking-wider">
              Step {calculateStep()} of 4
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#8C8275] hover:text-[#12100E] hover:bg-[#F5F0E8] transition cursor-pointer"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-scrollbar">
          {/* SECTION 1: WHAT DO YOU WANT TO DO? */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12100E] text-xs font-black text-white">
                  1
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#12100E]">
                    WHAT DO YOU WANT TO DO?
                  </h3>
                  <span className="text-[11px] text-[#665E55]">Choose up to 3 (FIFO auto-managed)</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCustomPrompt(activeCustomPrompt === 'task' ? null : 'task');
                  setCustomInputValue('');
                }}
                className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] px-2.5 py-1 text-xs text-[#665E55] hover:border-[#12100E] hover:text-[#12100E] transition cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Custom Task</span>
              </button>
            </div>

            {/* Custom Input Popover */}
            {activeCustomPrompt === 'task' && (
              <div className="rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] p-3 animate-in fade-in zoom-in-95 duration-150">
                <span className="text-xs font-semibold text-[#12100E] block mb-1.5">
                  Add a custom task or workflow:
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customInputValue}
                    onChange={(e) => setCustomInputValue(e.target.value)}
                    placeholder="e.g. AI for medical report analysis"
                    className="flex-1 rounded-lg border border-[#DDD6C9] bg-white px-3 py-1.5 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleAddCustom}
                    className="rounded-lg bg-[#12100E] px-3 py-1.5 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCustomPrompt(null)}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Selectable Chips/Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {allTaskOptions.map((task) => {
                const IconComponent = task.icon;
                const isSelected = localAnswers.tasks.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => handleToggleTask(task.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-left border text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                        : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#475569] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                    }`}
                  >
                    <IconComponent
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#8C8275]'}`}
                    />
                    <span className="truncate">{task.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* SECTION 2: WHO ARE YOU? */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12100E] text-xs font-black text-white">
                  2
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#12100E]">
                    WHO ARE YOU?
                  </h3>
                  <span className="text-[11px] text-[#665E55]">Choose the closest match (Up to 2)</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCustomPrompt(activeCustomPrompt === 'userType' ? null : 'userType');
                  setCustomInputValue('');
                }}
                className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] px-2.5 py-1 text-xs text-[#665E55] hover:border-[#12100E] hover:text-[#12100E] transition cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Custom Role</span>
              </button>
            </div>

            {/* Custom User Type Input */}
            {activeCustomPrompt === 'userType' && (
              <div className="rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] p-3 animate-in fade-in zoom-in-95 duration-150">
                <span className="text-xs font-semibold text-[#12100E] block mb-1.5">
                  Enter your role or profession:
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customInputValue}
                    onChange={(e) => setCustomInputValue(e.target.value)}
                    placeholder="e.g. Independent AI Consultant"
                    className="flex-1 rounded-lg border border-[#DDD6C9] bg-white px-3 py-1.5 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleAddCustom}
                    className="rounded-lg bg-[#12100E] px-3 py-1.5 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCustomPrompt(null)}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* User Type Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
              {allUserTypeOptions.map((ut) => {
                const IconComponent = ut.icon;
                const isSelected = localAnswers.userTypes.includes(ut.id);
                return (
                  <button
                    key={ut.id}
                    type="button"
                    onClick={() => handleToggleUserType(ut.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                        : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#475569] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                    }`}
                  >
                    <IconComponent
                      className={`h-5 w-5 mb-1.5 ${isSelected ? 'text-white' : 'text-[#8C8275]'}`}
                    />
                    <span className="text-[11px]">{ut.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* SECTION 3: WHAT'S YOUR BUDGET? */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12100E] text-xs font-black text-white">
                3
              </span>
              <div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#12100E]">
                  WHAT&apos;S YOUR BUDGET?
                </h3>
                <span className="text-[11px] text-[#665E55]">Select one option</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {/* Option 1: Free */}
              <button
                type="button"
                onClick={() => setLocalAnswers((prev) => ({ ...prev, budget: prev.budget === 'free' ? '' : 'free' }))}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  localAnswers.budget === 'free'
                    ? 'bg-[#12100E] border-[#12100E] text-white shadow-2xs'
                    : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#12100E] hover:bg-[#F5F0E8]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Tag className={`h-4 w-4 ${localAnswers.budget === 'free' ? 'text-white' : 'text-[#12100E]'}`} />
                  <span className="font-bold text-xs">Free</span>
                </div>
                <p className={`text-[11px] ${localAnswers.budget === 'free' ? 'text-white/80' : 'text-[#665E55]'}`}>
                  Free plan required
                </p>
              </button>

              {/* Option 2: Budget-friendly */}
              <button
                type="button"
                onClick={() => setLocalAnswers((prev) => ({ ...prev, budget: prev.budget === 'budget' ? '' : 'budget' }))}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  localAnswers.budget === 'budget'
                    ? 'bg-[#12100E] border-[#12100E] text-white shadow-2xs'
                    : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#12100E] hover:bg-[#F5F0E8]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Coins className={`h-4 w-4 ${localAnswers.budget === 'budget' ? 'text-white' : 'text-[#12100E]'}`} />
                  <span className="font-bold text-xs">Budget-friendly</span>
                </div>
                <p className={`text-[11px] ${localAnswers.budget === 'budget' ? 'text-white/80' : 'text-[#665E55]'}`}>
                  Under $20/month
                </p>
              </button>

              {/* Option 3: Flexible */}
              <button
                type="button"
                onClick={() => setLocalAnswers((prev) => ({ ...prev, budget: prev.budget === 'flexible' ? '' : 'flexible' }))}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  localAnswers.budget === 'flexible'
                    ? 'bg-[#12100E] border-[#12100E] text-white shadow-2xs'
                    : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#12100E] hover:bg-[#F5F0E8]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className={`h-4 w-4 ${localAnswers.budget === 'flexible' ? 'text-white' : 'text-[#12100E]'}`} />
                  <span className="font-bold text-xs">Flexible</span>
                </div>
                <p className={`text-[11px] ${localAnswers.budget === 'flexible' ? 'text-white/80' : 'text-[#665E55]'}`}>
                  Best fit for the task
                </p>
              </button>

              {/* Option 4: Business / Enterprise */}
              <button
                type="button"
                onClick={() => setLocalAnswers((prev) => ({ ...prev, budget: prev.budget === 'enterprise' ? '' : 'enterprise' }))}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  localAnswers.budget === 'enterprise'
                    ? 'bg-[#12100E] border-[#12100E] text-white shadow-2xs'
                    : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#12100E] hover:bg-[#F5F0E8]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className={`h-4 w-4 ${localAnswers.budget === 'enterprise' ? 'text-white' : 'text-[#12100E]'}`} />
                  <span className="font-bold text-xs">Business / Enterprise</span>
                </div>
                <p className={`text-[11px] ${localAnswers.budget === 'enterprise' ? 'text-white/80' : 'text-[#665E55]'}`}>
                  Team and security needs
                </p>
              </button>
            </div>
          </section>

          {/* SECTION 4: WHAT MATTERS MOST? */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12100E] text-xs font-black text-white">
                  4
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#12100E]">
                    WHAT MATTERS MOST?
                  </h3>
                  <span className="text-[11px] text-[#665E55]">Choose up to 3 priorities (FIFO auto-managed)</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveCustomPrompt(activeCustomPrompt === 'priority' ? null : 'priority');
                  setCustomInputValue('');
                }}
                className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] px-2.5 py-1 text-xs text-[#665E55] hover:border-[#12100E] hover:text-[#12100E] transition cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Custom Priority</span>
              </button>
            </div>

            {/* Custom Priority Input */}
            {activeCustomPrompt === 'priority' && (
              <div className="rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] p-3 animate-in fade-in zoom-in-95 duration-150">
                <span className="text-xs font-semibold text-[#12100E] block mb-1.5">
                  Enter your priority or constraint:
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customInputValue}
                    onChange={(e) => setCustomInputValue(e.target.value)}
                    placeholder="e.g. Works well with large PDF documents"
                    className="flex-1 rounded-lg border border-[#DDD6C9] bg-white px-3 py-1.5 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleAddCustom}
                    className="rounded-lg bg-[#12100E] px-3 py-1.5 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCustomPrompt(null)}
                    className="rounded-lg px-2.5 py-1.5 text-xs text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Priority Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {allPriorityOptions.map((priority) => {
                const IconComponent = priority.icon;
                const isSelected = localAnswers.priorities.includes(priority.id);
                return (
                  <button
                    key={priority.id}
                    type="button"
                    onClick={() => handleTogglePriority(priority.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                        : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#475569] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                    }`}
                  >
                    <IconComponent
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#8C8275]'}`}
                    />
                    <span className="truncate">{priority.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* OPTIONAL TECHNICAL REQUIREMENTS */}
          <div className="rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] overflow-hidden">
            <button
              type="button"
              onClick={() => setIsTechOpen(!isTechOpen)}
              className="w-full flex items-center justify-between p-3.5 text-xs font-semibold text-[#665E55] hover:text-[#12100E] transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#12100E]" />
                <span>Technical requirements (optional)</span>
              </div>
              {isTechOpen ? <ChevronUp className="h-4 w-4 text-[#8C8275]" /> : <ChevronDown className="h-4 w-4 text-[#8C8275]" />}
            </button>

            {isTechOpen && (
              <div className="p-4 pt-1 border-t border-[#DDD6C9] grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.apiAccess}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, apiAccess: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>API access</span>
                </label>

                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.openSource}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, openSource: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>Open source</span>
                </label>

                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.worksWithDocuments}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, worksWithDocuments: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>Works with documents</span>
                </label>

                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.multimodalInput}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, multimodalInput: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>Multimodal input</span>
                </label>

                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.commercialUse}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, commercialUse: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>Commercial use</span>
                </label>

                <label className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localAnswers.technical.selfHosted}
                    onChange={(e) =>
                      setLocalAnswers((prev) => ({
                        ...prev,
                        technical: { ...prev.technical, selfHosted: e.target.checked },
                      }))
                    }
                    className="rounded accent-[#12100E] h-4 w-4"
                  />
                  <span>Self-hosted</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 border-t border-[#DDD6C9] bg-[#FDFBF7]">
          <div className="flex items-center gap-1.5 text-[11px] text-[#665E55]">
            <Info className="h-3.5 w-3.5 text-[#8C8275] shrink-0" />
            <span>You can change these answers anytime</span>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-[#8C8275] hover:text-[#12100E] transition px-3 py-2 cursor-pointer"
            >
              Reset answers
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="inline-flex items-center gap-2 rounded-xl bg-[#12100E] hover:bg-black px-5 py-2.5 text-xs font-bold text-white shadow-xs transition cursor-pointer"
            >
              <span>Find Matching Tools</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

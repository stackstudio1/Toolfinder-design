import React, { useState, useMemo } from 'react';
import { X, Search, Check, Plus, FolderPlus } from 'lucide-react';
import { ToolItem, CuratedCollection } from '../data/toolfounderData';

interface CreateCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  tools: ToolItem[];
  onCreateCollection: (collection: CuratedCollection) => void;
}

export const CreateCollectionModal: React.FC<CreateCollectionModalProps> = ({
  isOpen,
  onClose,
  tools,
  onCreateCollection,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedToolIds, setSelectedToolIds] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter available tools by name, category, or provider
  const filteredTools = useMemo(() => {
    if (!searchFilter.trim()) return tools;
    const q = searchFilter.toLowerCase().trim();
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.provider.toLowerCase().includes(q)
    );
  }, [tools, searchFilter]);

  // Recalculate approximate monthly cost immediately
  const { totalCost, freeCount } = useMemo(() => {
    let cost = 0;
    let free = 0;
    selectedToolIds.forEach((id) => {
      const tool = tools.find((t) => t.id === id);
      if (tool) {
        if (tool.monthlyCost && typeof tool.monthlyCost === 'number') {
          cost += tool.monthlyCost;
        }
        if (tool.pricingType === 'Free' || tool.pricingType === 'Open Source') {
          free += 1;
        }
      }
    });
    return { totalCost: cost, freeCount: free };
  }, [selectedToolIds, tools]);

  if (!isOpen) return null;

  const toggleTool = (id: string) => {
    const next = new Set(selectedToolIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedToolIds(next);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (cleanTitle.length < 2 || selectedToolIds.size === 0 || isSubmitting) return;

    setIsSubmitting(true);

    const newCollection: CuratedCollection = {
      id: `custom_${Date.now()}`,
      title: cleanTitle,
      description: description.trim() || `Custom AI stack with ${selectedToolIds.size} tools.`,
      toolIds: Array.from(selectedToolIds),
      monthlyCost: `~$${totalCost}/mo`,
      saves: 1,
      isCustom: true,
    };

    onCreateCollection(newCollection);
    setTitle('');
    setDescription('');
    setSelectedToolIds(new Set());
    setSearchFilter('');
    setIsSubmitting(false);
    onClose();
  };

  const isValid = title.trim().length >= 2 && selectedToolIds.size > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl rounded-2xl border border-[#DDD6C9] bg-white shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-[#12100E]">
        {/* ================= MODAL HEADER ================= */}
        <div className="flex items-start justify-between border-b border-[#EAE4D9] p-5 bg-[#FAF7F2]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F0E8] border border-[#DDD6C9] text-[#12100E]">
              <FolderPlus className="h-5 w-5 text-[#D97706]" />
            </div>
            <div>
              <h3 className="font-serif font-serif-heading text-base sm:text-lg font-bold text-[#12100E] flex items-center gap-2">
                <span>Create New Collection</span>
              </h3>
              <p className="text-xs text-[#665E55] mt-0.5">
                Build your personal AI stack and save it to your Workspace
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#8C8275] hover:bg-[#EAE4D9] hover:text-[#12100E] transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ================= MODAL BODY (SCROLLABLE) ================= */}
        <form onSubmit={handleCreate} className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Collection Name */}
          <div>
            <label className="block text-xs font-semibold text-[#12100E]">
              Collection Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. My Startup Growth Stack..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] px-3.5 py-2.5 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden transition"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#12100E]">
              Description <span className="text-[#8C8275] font-normal">(optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="What is this collection for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] px-3.5 py-2 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden transition resize-none"
            />
          </div>

          {/* AI Tool Selection Section */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#12100E] flex items-center gap-2">
                <span>Select Tools</span>
                <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2 py-0.5 text-[10px] font-mono font-bold text-[#12100E]">
                  {selectedToolIds.size} selected
                </span>
                <span className="font-mono text-[10px] text-[#665E55]">
                  • Est. ~${totalCost}/mo
                </span>
              </label>

              {selectedToolIds.size > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedToolIds(new Set())}
                  className="text-[11px] text-[#665E55] hover:text-[#12100E] underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Tool Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8C8275]" />
              <input
                type="text"
                placeholder="Search tools to add..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] pl-9 pr-3 py-2 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden transition"
              />
              {searchFilter && (
                <button
                  type="button"
                  onClick={() => setSearchFilter('')}
                  className="absolute right-2.5 top-2.5 text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Scrollable Tool List */}
            <div className="max-h-52 overflow-y-auto rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] divide-y divide-[#EAE4D9] p-1">
              {filteredTools.length === 0 ? (
                <div className="py-6 text-center text-xs text-[#8C8275]">
                  No tools found matching &quot;{searchFilter}&quot;
                </div>
              ) : (
                filteredTools.map((tool) => {
                  const isSelected = selectedToolIds.has(tool.id);

                  return (
                    <div
                      key={tool.id}
                      onClick={() => toggleTool(tool.id)}
                      className={`flex items-center justify-between p-2 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F5F0E8] border border-[#DDD6C9]'
                          : 'hover:bg-[#FAF7F2] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        {/* Tool Avatar */}
                        <div
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-xs ring-1 ring-white"
                          style={{ backgroundColor: tool.color || '#3B82F6' }}
                        >
                          {tool.initials}
                        </div>

                        {/* Tool Info */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#12100E] truncate">
                              {tool.name}
                            </span>
                            <span className="rounded-full bg-[#FAF7F2] border border-[#DDD6C9] px-1.5 py-0.2 text-[9px] font-semibold text-[#665E55]">
                              {tool.category}
                            </span>
                          </div>
                          <p className="text-[10px] text-[#665E55] truncate mt-0.5 max-w-xs">
                            {tool.reason || tool.description}
                          </p>
                        </div>
                      </div>

                      {/* Right: Price + Checkbox */}
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-[11px] font-bold text-[#12100E]">
                          {tool.pricingText}
                        </span>

                        <div
                          className={`flex h-4 w-4 items-center justify-center rounded border transition ${
                            isSelected
                              ? 'border-[#12100E] bg-[#12100E] text-white'
                              : 'border-[#DDD6C9] bg-white'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </form>

        {/* ================= MODAL FOOTER ================= */}
        <div className="flex items-center justify-between border-t border-[#EAE4D9] p-4 bg-[#FAF7F2]">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono font-bold text-[#12100E]">
              {selectedToolIds.size} {selectedToolIds.size === 1 ? 'tool' : 'tools'}
            </span>
            <span className="text-[#DDD6C9]">•</span>
            <span className="font-mono font-bold text-[#12100E]">
              ~${totalCost}/mo
            </span>
            {freeCount > 0 && (
              <span className="text-[10px] text-emerald-700 font-medium hidden sm:inline">
                ({freeCount} free)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-[#665E55] hover:text-[#12100E] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreate}
              disabled={!isValid || isSubmitting}
              className="flex items-center gap-1.5 rounded-xl bg-[#12100E] hover:bg-black px-4.5 py-2 text-xs font-bold text-white shadow-xs transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Collection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

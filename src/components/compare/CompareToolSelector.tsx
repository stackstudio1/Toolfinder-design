import React, { useState } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';

interface CompareToolSelectorProps {
  selectedTools: ToolItem[];
  allTools: ToolItem[];
  onAddTool: (id: string) => void;
  onRemoveTool: (id: string) => void;
  onLoadPreset: (ids: string[]) => void;
}

export const CompareToolSelector: React.FC<CompareToolSelectorProps> = ({
  selectedTools,
  allTools,
  onAddTool,
  onRemoveTool,
  onLoadPreset,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const presets = [
    { title: 'Reference 5 Stack', ids: ['chatgpt', 'claude-3-5-sonnet', 'gemini-1-5-pro', 'perplexity-ai', 'midjourney-v6'] },
    { title: 'Top Coding LLMs', ids: ['cursor', 'claude-3-5-sonnet', 'claude-dev'] },
    { title: 'Next-Gen Video AI', ids: ['sora', 'runway-gen3', 'pika-2'] },
    { title: 'Frontier Image Engines', ids: ['midjourney-v6', 'flux-1', 'ideogram'] },
    { title: 'Knowledge & Search', ids: ['chatgpt', 'claude-3-5-sonnet', 'perplexity-ai'] },
  ];

  const availableTools = allTools.filter(
    (t) =>
      !selectedTools.some((s) => s.id === t.id) &&
      (t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="mt-8">
      {/* Selected tool pills & Add tool trigger */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="text-xs font-bold text-[#8C8275] uppercase tracking-wider mr-1">
          Comparing ({selectedTools.length}/5):
        </span>

        {selectedTools.map((tool) => (
          <div
            key={tool.id}
            className="flex items-center gap-2 rounded-full border border-[#DDD6C9] bg-white py-1.5 pl-2.5 pr-2 text-xs font-medium text-[#12100E] shadow-2xs hover:border-[#12100E]/40 transition-all"
          >
            <div
              className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-2xs"
              style={{ backgroundColor: tool.color }}
            >
              {tool.initials}
            </div>
            <span className="font-semibold">{tool.name}</span>
            <span className="text-[10px] text-[#8C8275]">{tool.category}</span>
            <button
              type="button"
              onClick={() => onRemoveTool(tool.id)}
              className="rounded-full p-0.5 text-[#8C8275] hover:bg-[#EFEAE1] hover:text-[#12100E]"
              title={`Remove ${tool.name}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {selectedTools.length < 5 && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1.5 rounded-full border border-dashed border-[#DDD6C9] bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-[#12100E] hover:border-[#12100E] hover:bg-white shadow-2xs transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add tool</span>
            </button>

            {isOpen && (
              <div className="absolute left-0 top-full z-40 mt-2 w-72 rounded-2xl border border-[#DDD6C9] bg-[#FAF6F0] p-3 shadow-2xl">
                <div className="relative mb-2">
                  <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8275]" />
                  <input
                    type="text"
                    placeholder="Search tools to compare..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-lg border border-[#DDD6C9] bg-white pl-8 pr-2.5 py-1.5 text-xs text-[#12100E] focus:outline-hidden"
                  />
                </div>

                <div className="max-h-56 overflow-y-auto space-y-1">
                  {availableTools.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => {
                        onAddTool(tool.id);
                        setIsOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs hover:bg-[#EFEAE1] transition-all"
                    >
                      <div
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-2xs"
                        style={{ backgroundColor: tool.color }}
                      >
                        {tool.initials}
                      </div>
                      <span className="font-semibold text-[#12100E] truncate">
                        {tool.name}
                      </span>
                      <span className="ml-auto text-[10px] text-[#8C8275]">
                        {tool.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Preset pills shortcut */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-[#8C8275]">Quick stacks:</span>
        {presets.map((p) => (
          <button
            key={p.title}
            type="button"
            onClick={() => onLoadPreset(p.ids)}
            className="rounded-full border border-[#DDD6C9] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#665E55] hover:border-[#12100E] hover:text-[#12100E] transition-colors"
          >
            {p.title}
          </button>
        ))}
      </div>
    </div>
  );
};

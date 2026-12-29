import React, { useState } from 'react';
import {
  X,
  Bookmark,
  ExternalLink,
  Trash2,
  Copy,
  CheckCircle2,
  Download,
  DollarSign,
  ArrowRight,
} from 'lucide-react';
import { AITool } from '../data/toolsData';

interface MyStackDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedTools: AITool[];
  onRemoveTool: (toolId: string) => void;
  onClearAll: () => void;
  onSelectTool: (tool: AITool) => void;
}

export const MyStackDrawer: React.FC<MyStackDrawerProps> = ({
  isOpen,
  onClose,
  savedTools,
  onRemoveTool,
  onClearAll,
  onSelectTool,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Breakdown counts
  const freeCount = savedTools.filter(
    (t) => t.pricingType === 'Free' || t.pricingType === 'Open Source'
  ).length;
  const freemiumCount = savedTools.filter((t) => t.pricingType === 'Freemium').length;
  const paidCount = savedTools.filter((t) => t.pricingType === 'Paid').length;

  const handleExportMarkdown = () => {
    let md = `# My AI Tool Stack\n\n`;
    md += `*Generated via ToolFinder on ${new Date().toLocaleDateString()}*\n\n`;
    md += `| Tool | Category | Pricing | Best For | Official URL |\n`;
    md += `| :--- | :--- | :--- | :--- | :--- |\n`;
    savedTools.forEach((t) => {
      md += `| **${t.name}** | ${t.category} | ${t.pricingType} | ${t.bestFor} | [Website](${t.websiteUrl}) |\n`;
    });
    md += `\n## Notes & Pipeline\n`;
    savedTools.forEach((t) => {
      md += `\n### ${t.name}\n- **Tagline**: ${t.tagline}\n- **Pricing**: ${t.pricingDetails}\n- **Strengths**: ${t.pros.join(', ')}\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-ai-stack-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = () => {
    const text = savedTools
      .map((t) => `• ${t.name} (${t.category} - ${t.pricingType}): ${t.websiteUrl}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 p-5">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-indigo-400 fill-current" />
            <h2 className="text-base font-bold text-white">My AI Stack ({savedTools.length})</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {savedTools.length === 0 ? (
            <div className="py-16 text-center text-xs text-slate-400 space-y-3">
              <Bookmark className="mx-auto h-8 w-8 text-slate-600" />
              <div className="text-sm font-semibold text-slate-300">Your stack is empty</div>
              <p className="max-w-xs mx-auto text-slate-500">
                Click the bookmark icon on any AI tool card to curate your personal production workflow.
              </p>
            </div>
          ) : (
            <>
              {/* Stack Summary Strip */}
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-center text-xs">
                <div>
                  <div className="text-slate-400 text-[11px]">Free / OSS</div>
                  <div className="font-mono text-sm font-bold text-emerald-400 tabular-nums">
                    {freeCount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px]">Freemium</div>
                  <div className="font-mono text-sm font-bold text-indigo-400 tabular-nums">
                    {freemiumCount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px]">Paid Tier</div>
                  <div className="font-mono text-sm font-bold text-amber-400 tabular-nums">
                    {paidCount}
                  </div>
                </div>
              </div>

              {/* Tools List */}
              <div className="space-y-2.5">
                {savedTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-3 transition-colors hover:border-slate-700"
                  >
                    <div
                      onClick={() => onSelectTool(tool)}
                      className="min-w-0 flex-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-xs hover:text-indigo-300">
                          {tool.name}
                        </span>
                        <span className="text-[10px] text-slate-400">·</span>
                        <span className="text-[11px] text-slate-400">{tool.pricingType}</span>
                      </div>
                      <div className="truncate text-[11px] text-slate-400 mt-0.5">
                        {tool.tagline}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={tool.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded p-1 text-slate-400 hover:text-indigo-400"
                        title="Visit"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        onClick={() => onRemoveTool(tool.id)}
                        className="rounded p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {savedTools.length > 0 && (
          <div className="border-t border-slate-800 bg-slate-950/95 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportMarkdown}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 py-2 font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export .MD</span>
              </button>

              <button
                onClick={handleCopySummary}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 py-2 font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={onClearAll}
              className="w-full text-center text-slate-500 hover:text-rose-400 py-1 transition-colors cursor-pointer"
            >
              Clear Entire Stack
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

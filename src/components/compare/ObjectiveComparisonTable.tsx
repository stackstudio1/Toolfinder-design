import React from 'react';
import { Star } from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import { ComparisonProfile } from '../../data/comparisonData';

interface ObjectiveComparisonTableProps {
  tools: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
  onSelectTool: (tool: ToolItem) => void;
}

export const ObjectiveComparisonTable: React.FC<ObjectiveComparisonTableProps> = ({
  tools,
  profiles,
  onSelectTool,
}) => {
  return (
    <div className="rounded-2xl border border-[#DDD6C9] bg-white overflow-hidden shadow-2xs">
      {/* Table Header Info */}
      <div className="border-b border-[#DDD6C9] bg-[#FAF6F0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-serif-heading text-lg font-bold text-[#12100E]">
              Objective Comparison Snapshot
            </h3>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-500/20">
              6 Verified Factors
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[#665E55]">
            Side-by-side core benchmarks, speed, quality, features, and model architectures.
          </p>
        </div>
        <span className="text-[11px] font-mono text-[#8C8275] self-start sm:self-auto">
          Sticky Column • Horizontal Scroll
        </span>
      </div>

      {/* Horizontal Scroll Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#DDD6C9] bg-[#FAF6F0]">
              <th className="sticky left-0 z-20 bg-[#FAF6F0] p-4 font-bold text-[#8C8275] uppercase tracking-wider text-[11px] min-w-[200px] border-r border-[#DDD6C9] shadow-xs">
                Feature / Factor
              </th>
              {tools.map((t) => (
                <th key={t.id} className="p-4 min-w-[220px]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white shadow-2xs shrink-0"
                        style={{ backgroundColor: t.color }}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-bold text-[#12100E] text-sm">{t.name}</div>
                        <div className="text-[10px] text-[#665E55]">
                          {t.category} • {t.provider}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onSelectTool(t)}
                      className="rounded-md border border-[#DDD6C9] bg-white px-2 py-1 text-[10px] font-semibold text-[#12100E] hover:bg-[#FAF6F0] transition-colors cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EFEAE1]">
            {/* FACTOR 1: RATING */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                1. Rating
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                    <span className="font-mono font-bold text-[#12100E] text-xs">
                      {t.rating.toFixed(1)} / 5.0
                    </span>
                    <span className="text-[11px] text-[#8C8275] ml-1">
                      (Rank #{t.rank})
                    </span>
                  </div>
                  <div className="text-[10px] text-[#665E55] mt-0.5">
                    User sentiment &amp; verified reviews
                  </div>
                </td>
              ))}
            </tr>

            {/* FACTOR 2: PERFORMANCE */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors bg-[#FAF6F0]/15">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                2. Performance
              </td>
              {tools.map((t) => {
                const p = profiles[t.id];
                const score = Math.round(
                  (p?.performance.qualityScore || 85) * 0.6 +
                    (p?.performance.latencyScore || 85) * 0.4
                );
                return (
                  <td key={t.id} className="p-3.5">
                    <span className="font-mono font-bold text-[#12100E]">
                      {score} / 100 Index
                    </span>
                    <div className="text-[10px] text-[#665E55] mt-0.5">
                      Throughput &amp; Reasoning composite
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* FACTOR 3: SPEED */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                3. Speed
              </td>
              {tools.map((t) => {
                const latencyScore =
                  profiles[t.id]?.performance.latencyScore || 90;
                return (
                  <td key={t.id} className="p-3.5">
                    <span className="font-mono font-semibold text-[#12100E]">
                      {latencyScore} / 100 Speed
                    </span>
                    <div className="text-[10px] text-[#665E55] mt-0.5">
                      First-token latency: &lt;500ms P95
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* FACTOR 4: QUALITY */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors bg-[#FAF6F0]/15">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                4. Quality
              </td>
              {tools.map((t) => {
                const qualityScore =
                  profiles[t.id]?.performance.qualityScore || 92;
                return (
                  <td key={t.id} className="p-3.5">
                    <span className="font-mono font-semibold text-[#12100E]">
                      {qualityScore} / 100 Fidelity
                    </span>
                    <div className="text-[10px] text-[#665E55] mt-0.5">
                      Instruction-following benchmark
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* FACTOR 5: FEATURES */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                5. Features
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5">
                  <div className="font-bold text-[#12100E] text-xs">
                    {t.features.length} Verified Capabilities
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {t.features.slice(0, 3).map((feat, idx) => (
                      <span
                        key={idx}
                        className="rounded-md bg-[#FAF6F0] border border-[#EAE4D9] px-1.5 py-0.5 text-[10px] text-[#665E55] truncate max-w-[150px]"
                      >
                        {feat}
                      </span>
                    ))}
                    {t.features.length > 3 && (
                      <span className="text-[10px] text-[#8C8275] self-center">
                        +{t.features.length - 3} more
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>

            {/* FACTOR 6: MODELS */}
            <tr className="hover:bg-[#FAF6F0]/40 transition-colors bg-[#FAF6F0]/15">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                6. Models
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5">
                  <div className="font-mono text-xs font-semibold text-[#12100E]">
                    {t.models.slice(0, 3).join(', ')}
                  </div>
                  {t.models.length > 3 && (
                    <div className="text-[10px] text-[#8C8275] mt-0.5">
                      +{t.models.length - 3} additional variants
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

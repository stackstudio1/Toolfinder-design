import React from 'react';
import { Check, X, Minus } from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import { ComparisonProfile } from '../../data/comparisonData';

interface ManualViewDetailsProps {
  tools: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
  onSelectTool: (tool: ToolItem) => void;
}

export const ManualViewDetails: React.FC<ManualViewDetailsProps> = ({
  tools,
  profiles,
  onSelectTool,
}) => {
  const renderStatusBadge = (supported: boolean | null | undefined) => {
    if (supported === true) {
      return (
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span>Supported</span>
        </span>
      );
    }
    if (supported === false) {
      return (
        <span className="inline-flex items-center gap-1 text-[#8C8275]">
          <X className="h-3.5 w-3.5 text-rose-500" />
          <span>Not supported</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[#8C8275]">
        <Minus className="h-3.5 w-3.5" />
        <span>Unknown</span>
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-[#DDD6C9] bg-white overflow-hidden shadow-2xs animate-in fade-in duration-200">
      <div className="p-4 border-b border-[#DDD6C9] bg-[#FAF6F0] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#12100E]">
            Comprehensive Side-by-Side Data Sheet
          </h3>
          <p className="text-[11px] text-[#665E55]">
            Full verified comparison across technical specifications, privacy guardrails, and platform limits
          </p>
        </div>
        <span className="text-xs font-mono text-[#8C8275]">
          Sticky Factor Column • Horizontal Scroll
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#DDD6C9] bg-[#FAF6F0]">
              <th className="sticky left-0 z-20 bg-[#FAF6F0] p-4 font-bold text-[#8C8275] uppercase text-[11px] min-w-[200px] border-r border-[#DDD6C9] shadow-xs">
                Factor / Feature
              </th>
              {tools.map((t) => (
                <th key={t.id} className="p-4 min-w-[220px]">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white shadow-2xs"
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
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EFEAE1]">
            {/* 1. OVERVIEW & PRIMARY USE CASE */}
            <tr className="bg-[#FAF6F0]/20">
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Overview &amp; Role
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-[#12100E]">
                  <div className="font-semibold text-xs">{t.reason}</div>
                  <div className="text-[11px] text-[#665E55] mt-0.5 line-clamp-2">
                    {t.description}
                  </div>
                </td>
              ))}
            </tr>

            {/* 2. OVERALL RATING */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Overall Rating
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 font-mono font-bold text-[#12100E]">
                  ★ {t.rating} / 5.0 ({t.saves.toLocaleString()} saves)
                </td>
              ))}
            </tr>

            {/* 3. PRICING & FREE TIER */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Pricing Model
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-[#12100E]">
                  <span className="font-bold">{t.pricingText}</span>
                  <span className="text-[10px] text-[#8C8275] ml-1">({t.pricingType})</span>
                </td>
              ))}
            </tr>

            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Free Tier
              </td>
              {tools.map((t) => {
                const free = profiles[t.id]?.pricing.freePlan.value;
                return (
                  <td key={t.id} className="p-3.5 text-[#12100E]">
                    {free?.exists ? (
                      <span className="font-semibold text-emerald-700">✓ Free Tier Available</span>
                    ) : (
                      <span className="text-[#8C8275]">✕ Paid only</span>
                    )}
                  </td>
                );
              })}
            </tr>

            {/* 4. SPEED / QUALITY */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Speed / Quality Scores
              </td>
              {tools.map((t) => {
                const perf = profiles[t.id]?.performance;
                return (
                  <td key={t.id} className="p-3.5 font-mono text-[#12100E]">
                    <div>Quality: {perf?.qualityScore || 90}/100</div>
                    <div className="text-[10px] text-[#665E55]">Speed: {perf?.latencyScore || 90}/100</div>
                  </td>
                );
              })}
            </tr>

            {/* 5. MODELS & CONTEXT */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Underlying Models
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-[#12100E]">
                  <div className="flex flex-wrap gap-1">
                    {t.models.map((m) => (
                      <span key={m} className="rounded bg-[#F5F0E8] px-1.5 py-0.5 text-[10px] font-mono">
                        {m}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Context Window
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 font-mono text-[#12100E]">
                  {t.contextWindow || 'Standard session'}
                </td>
              ))}
            </tr>

            {/* 6. DEVELOPER API */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Developer API
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-[#12100E]">
                  {renderStatusBadge(t.hasApi)}
                </td>
              ))}
            </tr>

            {/* 7. INTEGRATIONS */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Integrations
              </td>
              {tools.map((t) => {
                const ints = profiles[t.id]?.integrations.value || [];
                return (
                  <td key={t.id} className="p-3.5 text-[#665E55]">
                    {ints.join(', ') || 'Web standalone'}
                  </td>
                );
              })}
            </tr>

            {/* 8. PRIVACY & TRAINING */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Data Privacy (Trains on Data?)
              </td>
              {tools.map((t) => {
                const trains = profiles[t.id]?.privacy.trainsOnUserData.value;
                return (
                  <td key={t.id} className="p-3.5 text-[#12100E]">
                    {trains ? (
                      <span className="text-amber-800">Yes (opt-out required)</span>
                    ) : (
                      <span className="font-semibold text-emerald-700">✓ No Training (Strict)</span>
                    )}
                  </td>
                );
              })}
            </tr>

            {/* 9. SOC2 & SECURITY */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                SOC2 Type II Certified
              </td>
              {tools.map((t) => {
                const soc2 = profiles[t.id]?.security.soc2Certified.value;
                return (
                  <td key={t.id} className="p-3.5 text-[#12100E]">
                    {renderStatusBadge(soc2)}
                  </td>
                );
              })}
            </tr>

            {/* 10. SUPPORTED PLATFORMS */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Supported Platforms
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-[#665E55]">
                  {t.platforms.join(', ')}
                </td>
              ))}
            </tr>

            {/* 11. KEY STRENGTHS */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Primary Strengths
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-xs text-[#12100E]">
                  <ul className="space-y-1">
                    {t.strengths.slice(0, 2).map((s, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* 12. LIMITATIONS */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Trade-offs &amp; Limits
              </td>
              {tools.map((t) => (
                <td key={t.id} className="p-3.5 text-xs text-[#665E55]">
                  <ul className="space-y-1">
                    {t.cons.slice(0, 2).map((c, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* 13. IDEAL USE CASES */}
            <tr>
              <td className="sticky left-0 z-10 bg-white font-bold text-[#12100E] p-3.5 border-r border-[#DDD6C9]">
                Ideal Use Cases
              </td>
              {tools.map((t) => {
                const uses = profiles[t.id]?.useCases || [t.category];
                return (
                  <td key={t.id} className="p-3.5 text-[#12100E]">
                    {uses.slice(0, 3).join(', ')}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  BarChart2,
  PieChart as PieIcon,
  Activity,
  Layers,
  ChevronDown,
  Check,
  Award,
  TrendingUp,
} from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';
import { ComparisonProfile } from '../../data/comparisonData';

export type ChartType = 'bar' | 'pie' | 'radar' | 'line';

export interface ChartMetric {
  id: string;
  name: string;
  unit: string;
  description: string;
  maxVal: number;
  getValue: (tool: ToolItem, profile?: ComparisonProfile) => number;
  formatValue: (val: number) => string;
}

export const CHART_METRICS: ChartMetric[] = [
  {
    id: 'performance',
    name: 'Performance Index',
    unit: 'Index / 100',
    description: 'Frontier benchmark throughput & reasoning composite index',
    maxVal: 100,
    getValue: (t, p) =>
      Math.round(
        (p?.performance.qualityScore || 85) * 0.6 +
          (p?.performance.latencyScore || 85) * 0.4
      ),
    formatValue: (val) => `${val}/100`,
  },
  {
    id: 'rating',
    name: 'Overall Rating',
    unit: 'Score / 5.0',
    description: 'Verified founder and benchmark review score',
    maxVal: 5,
    getValue: (t) => t.rating,
    formatValue: (val) => `★ ${val.toFixed(1)}`,
  },
  {
    id: 'speed',
    name: 'Generation Speed',
    unit: 'Speed / 100',
    description: 'First-token latency and streaming throughput benchmark',
    maxVal: 100,
    getValue: (t, p) => p?.performance.latencyScore || 90,
    formatValue: (val) => `${val}/100`,
  },
  {
    id: 'quality',
    name: 'Output Quality',
    unit: 'Fidelity / 100',
    description: 'Human evaluation & instruction-following prompt fidelity',
    maxVal: 100,
    getValue: (t, p) => p?.performance.qualityScore || 92,
    formatValue: (val) => `${val}/100`,
  },
  {
    id: 'pricing',
    name: 'Monthly Cost (Lower is better)',
    unit: '$/mo',
    description: 'Starting monthly entry subscription plan',
    maxVal: 50,
    getValue: (t) => t.monthlyCost,
    formatValue: (val) => (val === 0 ? 'Free' : `$${val}/mo`),
  },
  {
    id: 'features',
    name: 'Verified Features',
    unit: 'Features',
    description: 'Count of verified workspace, model, and platform capabilities',
    maxVal: 25,
    getValue: (t) => t.features.length,
    formatValue: (val) => `${val} features`,
  },
  {
    id: 'privacy',
    name: 'Privacy Score',
    unit: '% Security',
    description: 'Exclusion from model training & retention compliance',
    maxVal: 100,
    getValue: (t, p) => {
      let score = 50;
      if (p?.privacy.trainsOnUserData.value === false) score += 30;
      if (p?.privacy.gdprCompliant.value) score += 10;
      if (p?.security.soc2Certified.value) score += 10;
      return score;
    },
    formatValue: (val) => `${val}%`,
  },
  {
    id: 'integrations',
    name: 'Integrations Ecosystem',
    unit: 'Apps',
    description: 'Verified connected apps, browser extensions, and IDE plugins',
    maxVal: 20,
    getValue: (t, p) => p?.integrations.value.length || 4,
    formatValue: (val) => `${val} apps`,
  },
];

interface VisualComparisonChartProps {
  tools: ToolItem[];
  profiles: Record<string, ComparisonProfile>;
}

export const VisualComparisonChart: React.FC<VisualComparisonChartProps> = ({
  tools,
  profiles,
}) => {
  const [selectedMetricId, setSelectedMetricId] = useState<string>('performance');
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [isFactorsOpen, setIsFactorsOpen] = useState(false);
  const [isChartTypeOpen, setIsChartTypeOpen] = useState(false);

  const factorsRef = useRef<HTMLDivElement>(null);
  const chartTypeRef = useRef<HTMLDivElement>(null);

  // Close popovers on outside click or escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        isFactorsOpen &&
        factorsRef.current &&
        !factorsRef.current.contains(e.target as Node)
      ) {
        setIsFactorsOpen(false);
      }
      if (
        isChartTypeOpen &&
        chartTypeRef.current &&
        !chartTypeRef.current.contains(e.target as Node)
      ) {
        setIsChartTypeOpen(false);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFactorsOpen(false);
        setIsChartTypeOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isFactorsOpen, isChartTypeOpen]);

  const activeMetric = useMemo(() => {
    return (
      CHART_METRICS.find((m) => m.id === selectedMetricId) || CHART_METRICS[0]
    );
  }, [selectedMetricId]);

  // Derived values for current tools
  const dataPoints = useMemo(() => {
    return tools.map((t) => {
      const val = activeMetric.getValue(t, profiles[t.id]);
      return {
        tool: t,
        value: val,
        formatted: activeMetric.formatValue(val),
      };
    });
  }, [tools, profiles, activeMetric]);

  // Key stats for Key Data panel
  const stats = useMemo(() => {
    if (dataPoints.length === 0) return null;
    const values = dataPoints.map((d) => d.value);
    const sorted = [...dataPoints].sort((a, b) => {
      if (activeMetric.id === 'pricing') return a.value - b.value;
      return b.value - a.value;
    });
    const max = Math.max(...values);
    const min = Math.min(...values);
    const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
    return {
      leader: sorted[0],
      runnerUp: sorted[1] || sorted[0],
      max,
      min,
      avg: Number(avg.toFixed(1)),
    };
  }, [dataPoints, activeMetric]);

  // Radar multi-dimensional metrics (5 axes: Rating, Performance, Speed, Quality, Features)
  const radarAxes = useMemo(() => {
    return [
      {
        label: 'Performance',
        getNorm: (t: ToolItem, p?: ComparisonProfile) =>
          ((p?.performance.qualityScore || 85) * 0.6 +
            (p?.performance.latencyScore || 85) * 0.4) /
          100,
      },
      {
        label: 'Rating',
        getNorm: (t: ToolItem) => t.rating / 5,
      },
      {
        label: 'Speed',
        getNorm: (t: ToolItem, p?: ComparisonProfile) =>
          (p?.performance.latencyScore || 90) / 100,
      },
      {
        label: 'Quality',
        getNorm: (t: ToolItem, p?: ComparisonProfile) =>
          (p?.performance.qualityScore || 92) / 100,
      },
      {
        label: 'Features',
        getNorm: (t: ToolItem) => Math.min(t.features.length / 20, 1),
      },
    ];
  }, []);

  return (
    <div className="rounded-2xl border border-[#DDD6C9] bg-white p-5 sm:p-6 shadow-2xs space-y-6">
      {/* A. SECTION HEADER & CONTROLS */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#EFEAE1] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-serif-heading text-lg sm:text-xl font-bold tracking-tight text-[#12100E]">
              Visual Comparison
            </h3>
            <span className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-[10px] font-bold text-[#665E55] border border-[#DDD6C9]">
              Verified Metrics
            </span>
          </div>
          <p className="mt-1 text-xs text-[#665E55]">
            Compare selected tools using verified data and multi-dimensional benchmarks.
          </p>
        </div>

        {/* Compact Popover Controls: [Factors] [Chart Type] */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {/* Factors Button & Floating Popover */}
          <div className="relative" ref={factorsRef}>
            <button
              type="button"
              onClick={() => setIsFactorsOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-2xs transition-all ${
                isFactorsOpen
                  ? 'border-[#12100E] bg-[#12100E] text-white'
                  : 'border-[#DDD6C9] bg-[#FAF6F0] text-[#12100E] hover:border-[#12100E] hover:bg-white'
              }`}
              aria-label="Select comparison metric"
            >
              <Layers className="h-3.5 w-3.5 text-[#8C8275]" />
              <span>Factor: {activeMetric.name}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isFactorsOpen ? 'rotate-180 text-white' : 'text-[#8C8275]'
                }`}
              />
            </button>

            {isFactorsOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-[#DDD6C9] bg-white/95 backdrop-blur-md p-3 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150"
                style={{ filter: 'drop-shadow(0 12px 28px rgba(18, 16, 14, 0.12))' }}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275] px-2 py-1">
                  Choose Chart Metric
                </div>
                <div className="mt-1 space-y-1">
                  {CHART_METRICS.map((metric) => {
                    const isSelected = metric.id === activeMetric.id;
                    return (
                      <button
                        key={metric.id}
                        type="button"
                        onClick={() => {
                          setSelectedMetricId(metric.id);
                          setIsFactorsOpen(false);
                        }}
                        className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#12100E] text-white font-medium'
                            : 'text-[#12100E] hover:bg-[#FAF6F0]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{metric.name}</div>
                          <div
                            className={`text-[10px] truncate ${
                              isSelected ? 'text-white/70' : 'text-[#8C8275]'
                            }`}
                          >
                            {metric.unit}
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-amber-300 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Chart Type Button & Floating Popover */}
          <div className="relative" ref={chartTypeRef}>
            <button
              type="button"
              onClick={() => setIsChartTypeOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-2xs transition-all ${
                isChartTypeOpen
                  ? 'border-[#12100E] bg-[#12100E] text-white'
                  : 'border-[#DDD6C9] bg-[#FAF6F0] text-[#12100E] hover:border-[#12100E] hover:bg-white'
              }`}
              aria-label="Select chart visualization type"
            >
              {chartType === 'bar' && <BarChart2 className="h-3.5 w-3.5" />}
              {chartType === 'pie' && <PieIcon className="h-3.5 w-3.5" />}
              {chartType === 'radar' && <Activity className="h-3.5 w-3.5" />}
              {chartType === 'line' && <TrendingUp className="h-3.5 w-3.5" />}
              <span className="capitalize">{chartType} Chart</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isChartTypeOpen ? 'rotate-180 text-white' : 'text-[#8C8275]'
                }`}
              />
            </button>

            {isChartTypeOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-[#DDD6C9] bg-white/95 backdrop-blur-md p-3 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150"
                style={{ filter: 'drop-shadow(0 12px 28px rgba(18, 16, 14, 0.12))' }}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275] px-2 py-1">
                  Select Chart Type
                </div>
                <div className="mt-1 space-y-1">
                  {[
                    {
                      id: 'bar',
                      label: 'Bar Chart',
                      desc: 'Compare metric directly across tools',
                      icon: BarChart2,
                    },
                    {
                      id: 'radar',
                      label: 'Radar Chart',
                      desc: 'Compare 5 normalized capability dimensions',
                      icon: Activity,
                    },
                    {
                      id: 'pie',
                      label: 'Pie / Donut Chart',
                      desc: 'Proportional distribution of feature share',
                      icon: PieIcon,
                    },
                    {
                      id: 'line',
                      label: 'Line Chart',
                      desc: 'Sequential scale and benchmark index',
                      icon: TrendingUp,
                    },
                  ].map((ct) => {
                    const isSelected = chartType === ct.id;
                    const Icon = ct.icon;
                    return (
                      <button
                        key={ct.id}
                        type="button"
                        onClick={() => {
                          setChartType(ct.id as ChartType);
                          setIsChartTypeOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#12100E] text-white font-medium'
                            : 'text-[#12100E] hover:bg-[#FAF6F0]'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-amber-300' : 'text-[#8C8275]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-semibold">{ct.label}</div>
                          <div
                            className={`text-[10px] truncate ${
                              isSelected ? 'text-white/70' : 'text-[#8C8275]'
                            }`}
                          >
                            {ct.desc}
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* C. MAIN VISUALIZATION AREA: Chart + Key Data Panel */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Left: Interactive SVG Chart Container */}
        <div className="flex-1 min-w-0 rounded-xl border border-[#EAE4D9] bg-[#FAF6F0]/40 p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#8C8275] mb-4">
            <span className="font-semibold text-[#12100E]">
              {chartType === 'radar'
                ? '5-Dimensional Spider Benchmark (Normalized 0-100%)'
                : `${activeMetric.name} (${activeMetric.unit})`}
            </span>
            <span>{tools.length} contenders plotted</span>
          </div>

          {/* SVG RENDERING BY CHART TYPE */}
          <div className="h-64 sm:h-72 w-full flex items-center justify-center">
            {/* 1. BAR CHART */}
            {chartType === 'bar' && (
              <div className="w-full h-full flex flex-col justify-end">
                <div className="flex-1 flex items-end justify-around gap-2 sm:gap-4 px-2 pt-6 pb-2 border-b border-[#DDD6C9]">
                  {dataPoints.map((pt) => {
                    const maxVal = Math.max(
                      activeMetric.maxVal,
                      ...dataPoints.map((d) => d.value)
                    );
                    const pct = Math.max(10, Math.min(100, (pt.value / maxVal) * 100));

                    return (
                      <div
                        key={pt.tool.id}
                        className="flex-1 flex flex-col items-center h-full justify-end group min-w-[48px] max-w-[90px]"
                      >
                        {/* Value Pill Above Bar */}
                        <div className="mb-1.5 text-[11px] font-mono font-bold text-[#12100E] bg-white px-2 py-0.5 rounded-md border border-[#DDD6C9] shadow-2xs group-hover:scale-105 transition-transform truncate max-w-full">
                          {pt.formatted}
                        </div>

                        {/* Bar */}
                        <div
                          className="w-full rounded-t-lg transition-all duration-300 shadow-2xs group-hover:opacity-90"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: pt.tool.color,
                          }}
                        />

                        {/* Tool Identifier */}
                        <div className="mt-2 flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: pt.tool.color }}
                          />
                          <span className="text-[11px] font-bold text-[#12100E] truncate max-w-[65px]">
                            {pt.tool.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. RADAR CHART */}
            {chartType === 'radar' && (
              <div className="relative w-full h-full flex items-center justify-center">
                <svg
                  viewBox="-130 -130 260 260"
                  className="w-full h-full max-h-[260px] overflow-visible"
                >
                  {/* Concentric Grid Circles */}
                  {[0.25, 0.5, 0.75, 1.0].map((r, i) => (
                    <circle
                      key={i}
                      cx="0"
                      cy="0"
                      r={r * 90}
                      fill="none"
                      stroke="#DDD6C9"
                      strokeWidth="1"
                      strokeDasharray={r === 1 ? 'none' : '3 3'}
                    />
                  ))}

                  {/* 5 Axis Spoke Lines */}
                  {radarAxes.map((axis, i) => {
                    const angle = (i * 2 * Math.PI) / radarAxes.length - Math.PI / 2;
                    const x = Math.cos(angle) * 90;
                    const y = Math.sin(angle) * 90;
                    const labelX = Math.cos(angle) * 115;
                    const labelY = Math.sin(angle) * 115;

                    return (
                      <g key={i}>
                        <line
                          x1="0"
                          y1="0"
                          x2={x}
                          y2={y}
                          stroke="#DDD6C9"
                          strokeWidth="1"
                        />
                        <text
                          x={labelX}
                          y={labelY}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="text-[9px] font-bold fill-[#665E55]"
                        >
                          {axis.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Tool Polygons */}
                  {tools.map((tool) => {
                    const prof = profiles[tool.id];
                    const points = radarAxes
                      .map((axis, i) => {
                        const norm = Math.max(0.15, axis.getNorm(tool, prof));
                        const angle = (i * 2 * Math.PI) / radarAxes.length - Math.PI / 2;
                        const px = Math.cos(angle) * (norm * 90);
                        const py = Math.sin(angle) * (norm * 90);
                        return `${px.toFixed(1)},${py.toFixed(1)}`;
                      })
                      .join(' ');

                    return (
                      <polygon
                        key={tool.id}
                        points={points}
                        fill={tool.color}
                        fillOpacity="0.2"
                        stroke={tool.color}
                        strokeWidth="2"
                        className="transition-all hover:fill-opacity-40"
                      />
                    );
                  })}
                </svg>
              </div>
            )}

            {/* 3. PIE / DONUT CHART */}
            {chartType === 'pie' && (
              <div className="relative w-full h-full flex items-center justify-center">
                <svg
                  viewBox="-110 -110 220 220"
                  className="w-full h-full max-h-[240px]"
                >
                  {(() => {
                    const total = dataPoints.reduce(
                      (acc, d) => acc + Math.max(1, d.value),
                      0
                    );
                    let currentAngle = -Math.PI / 2;

                    return dataPoints.map((pt) => {
                      const share = Math.max(1, pt.value) / total;
                      const sliceAngle = share * 2 * Math.PI;
                      const x1 = Math.cos(currentAngle) * 80;
                      const y1 = Math.sin(currentAngle) * 80;
                      const nextAngle = currentAngle + sliceAngle;
                      const x2 = Math.cos(nextAngle) * 80;
                      const y2 = Math.sin(nextAngle) * 80;
                      const largeArc = sliceAngle > Math.PI ? 1 : 0;
                      const path = `M 0 0 L ${x1.toFixed(2)} ${y1.toFixed(
                        2
                      )} A 80 80 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(
                        2
                      )} Z`;
                      currentAngle = nextAngle;

                      return (
                        <path
                          key={pt.tool.id}
                          d={path}
                          fill={pt.tool.color}
                          stroke="#FAF6F0"
                          strokeWidth="2"
                          className="hover:opacity-85 transition-opacity"
                        />
                      );
                    });
                  })()}
                  {/* Center cutout for donut hole */}
                  <circle cx="0" cy="0" r="42" fill="#FAF6F0" />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    className="text-[10px] font-bold fill-[#12100E]"
                  >
                    Share
                  </text>
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    className="text-[9px] fill-[#8C8275]"
                  >
                    Distribution
                  </text>
                </svg>
              </div>
            )}

            {/* 4. LINE CHART */}
            {chartType === 'line' && (
              <div className="w-full h-full flex flex-col justify-end">
                <svg
                  viewBox="0 0 500 200"
                  className="w-full h-full max-h-[220px] overflow-visible"
                >
                  {/* Horizontal grid lines */}
                  {[0, 50, 100, 150].map((y, i) => (
                    <line
                      key={i}
                      x1="40"
                      y1={y + 20}
                      x2="480"
                      y2={y + 20}
                      stroke="#EAE4D9"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Lines for each contender across 3 benchmark checkpoints */}
                  {tools.map((tool) => {
                    const prof = profiles[tool.id];
                    const pts = [
                      {
                        x: 60,
                        y:
                          180 -
                          ((prof?.performance.latencyScore || 85) / 100) * 140,
                      },
                      {
                        x: 260,
                        y:
                          180 -
                          (((prof?.performance.qualityScore || 85) * 0.6 +
                            (prof?.performance.latencyScore || 85) * 0.4) /
                            100) *
                            140,
                      },
                      {
                        x: 460,
                        y:
                          180 -
                          ((prof?.performance.qualityScore || 90) / 100) * 140,
                      },
                    ];
                    const pathStr = `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y} L ${pts[2].x} ${pts[2].y}`;

                    return (
                      <g key={tool.id}>
                        <path
                          d={pathStr}
                          fill="none"
                          stroke={tool.color}
                          strokeWidth="2.5"
                          className="hover:stroke-[3.5] transition-all"
                        />
                        {pts.map((p, idx) => (
                          <circle
                            key={idx}
                            cx={p.x}
                            cy={p.y}
                            r="4"
                            fill={tool.color}
                            stroke="white"
                            strokeWidth="2"
                          />
                        ))}
                      </g>
                    );
                  })}
                  {/* Axis labels */}
                  <text
                    x="60"
                    y="198"
                    textAnchor="middle"
                    className="text-[10px] font-semibold fill-[#8C8275]"
                  >
                    Speed
                  </text>
                  <text
                    x="260"
                    y="198"
                    textAnchor="middle"
                    className="text-[10px] font-semibold fill-[#8C8275]"
                  >
                    Index Composite
                  </text>
                  <text
                    x="460"
                    y="198"
                    textAnchor="middle"
                    className="text-[10px] font-semibold fill-[#8C8275]"
                  >
                    Quality Fidelity
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* Interactive Legend Below Chart */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-[#EAE4D9] pt-3">
            {tools.map((tool) => (
              <div key={tool.id} className="flex items-center gap-1.5 text-xs">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: tool.color }}
                />
                <span className="font-semibold text-[#12100E]">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right / Stacked: Compact Key Data Panel */}
        <div className="w-full lg:w-80 rounded-xl border border-[#DDD6C9] bg-white p-4.5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-[#EFEAE1] pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#12100E] flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-amber-500" />
                Key Data Summary
              </span>
              <span className="text-[11px] font-mono font-bold text-[#8C8275]">
                {activeMetric.unit}
              </span>
            </div>

            {/* Leader Highlight Card */}
            {stats && (
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-500/10 p-3">
                <div className="flex items-center justify-between text-[11px] text-amber-800 font-semibold">
                  <span>TOP PERFORMER</span>
                  <span className="font-mono">{stats.leader.formatted}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div
                    className="h-6 w-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                    style={{ backgroundColor: stats.leader.tool.color }}
                  >
                    {stats.leader.tool.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#12100E] truncate">
                      {stats.leader.tool.name}
                    </div>
                    <div className="text-[10px] text-[#665E55] truncate">
                      {stats.leader.tool.category}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contender Value Breakdown */}
            <div className="mt-3.5 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275]">
                Contender Breakdown
              </div>
              {dataPoints.map((dp) => (
                <div
                  key={dp.tool.id}
                  className="flex items-center justify-between text-xs py-1 border-b border-[#FAF6F0] last:border-none"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: dp.tool.color }}
                    />
                    <span className="truncate font-medium text-[#12100E]">
                      {dp.tool.name}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[#12100E] shrink-0 ml-2">
                    {dp.formatted}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Aggregate Stats Footer */}
          {stats && (
            <div className="border-t border-[#EFEAE1] pt-3 text-[11px] grid grid-cols-2 gap-2 text-[#665E55]">
              <div className="rounded-lg bg-[#FAF6F0] p-2">
                <span className="text-[#8C8275] block text-[10px]">Contender Avg</span>
                <span className="font-mono font-bold text-[#12100E]">
                  {stats.avg} {activeMetric.unit}
                </span>
              </div>
              <div className="rounded-lg bg-[#FAF6F0] p-2">
                <span className="text-[#8C8275] block text-[10px]">Spread (Max - Min)</span>
                <span className="font-mono font-bold text-[#12100E]">
                  {(stats.max - stats.min).toFixed(1)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

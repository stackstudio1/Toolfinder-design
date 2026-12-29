import React from 'react';
import {
  Star,
  Heart,
  Settings,
  Share2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ToolItem } from '../../data/toolfounderData';

interface DiscoverToolCardProps {
  tool: ToolItem;
  viewMode: 'grid' | 'list';
  onSelect: (tool: ToolItem) => void;
  isSaved: boolean;
  onToggleSave: (toolId: string) => void;
  isCompared: boolean;
  onToggleCompare: (toolId: string) => void;
  onToast: (msg: string) => void;
  matchScore?: number;
}

export const DiscoverToolCard: React.FC<DiscoverToolCardProps> = ({
  tool,
  viewMode,
  onSelect,
  isSaved,
  onToggleSave,
  onToast,
  matchScore,
}) => {
  const formattedSaves = tool.saves.toLocaleString();

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      const shareUrl = `${window.location.origin}?tool=${tool.id}`;
      navigator.clipboard.writeText(shareUrl);
      onToast(`Copied ${tool.name} link to clipboard!`);
    } else {
      onToast(`Share link: ${window.location.origin}?tool=${tool.id}`);
    }
  };

  const handleCostClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToast(`${tool.name}: Starting at ${tool.pricingText}`);
  };

  // Avatar colors and initials
  const getToolAvatar = () => {
    const id = tool.id.toLowerCase();
    if (id.includes('chatgpt')) {
      return { bg: '#10A37F', initials: 'CG' };
    }
    if (id.includes('claude')) {
      return { bg: '#D97706', initials: 'AI' };
    }
    if (id.includes('midjourney')) {
      return { bg: '#0F172A', initials: 'MJ' };
    }
    if (id.includes('dall-e')) {
      return { bg: '#EA580C', initials: 'DE' };
    }
    if (id.includes('runway')) {
      return { bg: '#7C3AED', initials: 'RW' };
    }
    if (id.includes('pika')) {
      return { bg: '#EC4899', initials: 'PK' };
    }
    return { bg: tool.color || '#2563EB', initials: tool.initials };
  };

  const avatar = getToolAvatar();

  const getSubtitle = () => {
    const id = tool.id.toLowerCase();
    if (id.includes('chatgpt')) return 'OpenAI • Chat & Writing • freemium';
    if (id.includes('claude')) return 'Anthropic • Reasoning • subscription';
    if (id.includes('midjourney')) return 'Midjourney • Text-to-Image • subscription';
    if (id.includes('dall-e')) return 'OpenAI • Text-to-Image • subscription';
    if (id.includes('runway')) return 'Runway • Video Generation • subscription';
    if (id.includes('pika')) return 'Pika Labs • Video Generation • freemium';

    const provider = tool.provider;
    const categorySub =
      tool.category === 'Writing'
        ? 'Chat & Writing'
        : tool.category === 'Video'
        ? 'Video Generation'
        : tool.category === 'Image'
        ? 'Text-to-Image'
        : tool.category === 'Coding'
        ? 'AI Code Assistant'
        : tool.category === 'Research'
        ? 'Research & Citations'
        : tool.category;
    const priceType = tool.pricingType.toLowerCase();
    return `${provider} • ${categorySub} • ${priceType}`;
  };

  const getPricingBadge = () => {
    const id = tool.id.toLowerCase();
    if (id.includes('chatgpt')) return 'Free + $20/mo';
    if (id.includes('claude')) return '$20/mo';
    if (id.includes('midjourney')) return '$30/mo';
    if (id.includes('dall-e')) return 'Included';
    if (id.includes('runway')) return '$15/mo';
    if (id.includes('pika')) return 'Free + $10/mo';
    return tool.pricingText || (tool.monthlyCost > 0 ? `$${tool.monthlyCost}/mo` : 'Free');
  };

  const getCapabilityBadges = (): string[] => {
    const id = tool.id.toLowerCase();
    if (id.includes('chatgpt')) {
      return ['Long-form supported', 'Reasoning supported', 'Chat limited'];
    }
    if (id.includes('claude')) {
      return ['Long-form supported', 'Reasoning supported', 'Chat limited'];
    }
    if (id.includes('midjourney')) {
      return ['Text-to-Image supported', 'Inpainting supported', 'Upscaling limited'];
    }
    if (id.includes('dall-e')) {
      return ['Text-to-Image supported', 'Inpainting supported', 'Upscaling limited'];
    }
    if (id.includes('runway')) {
      return ['Text-to-Video supported', 'Editing tools', 'Custom styles'];
    }
    if (id.includes('pika')) {
      return ['Text-to-Video supported', 'Effects & styles', 'Fast generation'];
    }

    const badges: string[] = [];
    if (tool.features.some((f) => f.toLowerCase().includes('video'))) {
      badges.push('Text-to-Video supported');
    } else if (tool.features.some((f) => f.toLowerCase().includes('image'))) {
      badges.push('Text-to-Image supported');
    } else if (tool.category === 'Coding') {
      badges.push('Code generation');
    } else {
      badges.push('Long-form supported');
    }

    if (tool.features.some((f) => f.toLowerCase().includes('reason'))) {
      badges.push('Reasoning supported');
    } else if (tool.features.some((f) => f.toLowerCase().includes('inpaint'))) {
      badges.push('Inpainting supported');
    } else {
      badges.push('Editing tools');
    }

    if (tool.pricingType === 'Freemium') {
      badges.push('Chat limited');
    } else if (tool.pricingType === 'Paid') {
      badges.push('Upscaling limited');
    } else {
      badges.push('Fast generation');
    }

    return badges;
  };

  const capabilityBadges = getCapabilityBadges();
  const verifiedDate = '2024-12-12';

  // ---------------- LIST VIEW ROW ----------------
  if (viewMode === 'list') {
    return (
      <div
        onClick={() => onSelect(tool)}
        className="group relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl border border-[#DDD6C9] bg-white p-4.5 hover:border-[#12100E]/40 hover:shadow-md transition-all shadow-2xs cursor-pointer text-[#12100E]"
      >
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white font-bold text-sm shadow-2xs"
            style={{ backgroundColor: avatar.bg }}
          >
            {avatar.initials}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-base text-[#12100E] group-hover:text-black transition">
                {tool.name}
              </span>
              <span className="rounded-md bg-[#EFEAE1] px-2 py-0.5 text-[10px] font-medium text-[#665E55] border border-[#DDD6C9]">
                {tool.category}
              </span>
              <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                <span>Verified</span>
              </span>
              <span className="text-[11px] text-[#8C8275]">• {verifiedDate}</span>

              {matchScore !== undefined && matchScore > 0 && (
                <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
                  {matchScore}% Match
                </span>
              )}
            </div>

            <p className="text-xs text-[#665E55] mt-0.5">{getSubtitle()}</p>

            <p className="text-xs text-[#665E55] mt-1.5 line-clamp-1 max-w-2xl">
              {tool.description}
            </p>

            {/* Capability Badges */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {capabilityBadges.slice(0, 3).map((badge, i) => (
                <span
                  key={i}
                  className="rounded-lg bg-[#F5F0E8] border border-[#DDD6C9] text-[#475569] px-2 py-0.5 text-[10px] font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* List Right Controls */}
        <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 border-[#DDD6C9] pt-3 md:pt-0">
          <div className="text-left md:text-right">
            <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>{tool.rating.toFixed(1)}</span>
              <span className="text-[#8C8275] font-normal ml-1">👥 {formattedSaves}</span>
            </div>
            <div className="mt-1">
              <span className="rounded-lg bg-[#F5F0E8] border border-[#DDD6C9] px-2.5 py-0.5 text-xs font-bold text-[#12100E]">
                {getPricingBadge()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(tool.id);
              }}
              title={isSaved ? 'Saved' : 'Save tool'}
              className={`rounded-xl p-2 transition cursor-pointer ${
                isSaved
                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                  : 'bg-white border border-[#DDD6C9] text-[#8C8275] hover:text-rose-600 hover:bg-[#F5F0E8]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(tool);
              }}
              className="rounded-xl bg-[#12100E] hover:bg-black px-4 py-2 text-xs font-bold text-white shadow-2xs transition cursor-pointer"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- GRID VIEW CARD ----------------
  return (
    <div
      onClick={() => onSelect(tool)}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#DDD6C9] bg-white p-5 hover:border-[#12100E]/40 hover:shadow-md transition-all duration-200 shadow-2xs cursor-pointer text-[#12100E]"
    >
      <div>
        {/* Top Header Row: Avatar, Name, Category, Verified, Date, Heart */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Avatar Circle */}
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white font-black text-sm shadow-xs"
              style={{ backgroundColor: avatar.bg }}
            >
              {avatar.initials}
            </div>

            <div className="min-w-0 flex-1">
              {/* Row 1: Name, Pill, Verified, Date */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-sm text-[#12100E] group-hover:text-black transition truncate">
                  {tool.name}
                </span>
                <span className="rounded-md bg-[#EFEAE1] px-2 py-0.5 text-[10px] font-medium text-[#665E55] border border-[#DDD6C9]">
                  {tool.category}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Verified</span>
                </span>
                <span className="text-[11px] text-[#8C8275]">• {verifiedDate}</span>
              </div>

              {/* Row 2: Subtitle */}
              <p className="text-xs text-[#665E55] mt-1 truncate">
                {getSubtitle()}
              </p>
            </div>
          </div>

          {/* Heart Save Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(tool.id);
            }}
            title={isSaved ? 'Remove from saved' : 'Save tool'}
            className="p-1 text-[#8C8275] hover:text-rose-500 transition cursor-pointer shrink-0"
          >
            <Heart
              className={`h-4 w-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`}
            />
          </button>
        </div>

        {/* Match score pill if questionnaire active */}
        {matchScore !== undefined && matchScore > 0 && (
          <div className="mt-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold">
              <Sparkles className="h-3 w-3" />
              <span>{matchScore}% Match</span>
            </span>
          </div>
        )}

        {/* Description */}
        <p className="mt-3 text-xs text-[#665E55] leading-relaxed line-clamp-2">
          {tool.description}
        </p>

        {/* Capability Badges */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {capabilityBadges.slice(0, 3).map((badge, i) => (
            <span
              key={i}
              className="rounded-lg bg-[#F5F0E8] border border-[#DDD6C9] text-[#475569] px-2.5 py-1 text-[11px] font-medium"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Card Bottom Stats & Actions */}
      <div className="mt-4 pt-3.5 border-t border-[#DDD6C9]">
        {/* Rating & Pricing Row */}
        <div className="flex items-center justify-between text-xs mb-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-500 font-bold">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>{tool.rating.toFixed(1)}</span>
            </div>
            <span className="text-[11px] text-[#8C8275]">👥 {formattedSaves}</span>
          </div>

          <div className="rounded-lg bg-[#F5F0E8] border border-[#DDD6C9] px-2.5 py-0.5 text-xs font-bold text-[#12100E]">
            {getPricingBadge()}
          </div>
        </div>

        {/* 3 Action Buttons */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(tool);
            }}
            className="flex-1 rounded-xl bg-[#12100E] hover:bg-black py-2 text-xs font-bold text-white text-center shadow-2xs transition cursor-pointer"
          >
            View Details
          </button>

          <button
            type="button"
            onClick={handleCostClick}
            className="flex items-center gap-1.5 rounded-xl border border-[#DDD6C9] bg-white hover:bg-[#F5F0E8] px-3 py-2 text-xs text-[#12100E] font-medium transition cursor-pointer"
          >
            <Settings className="h-3.5 w-3.5 text-[#8C8275]" />
            <span className="text-[11px]">Cost</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-xl border border-[#DDD6C9] bg-white hover:bg-[#F5F0E8] px-3 py-2 text-xs text-[#12100E] font-medium transition cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-[#8C8275]" />
            <span className="text-[11px]">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

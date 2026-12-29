# Toolfounder Compare — Updated Pricing Comparison & Quick Details Architecture

An authentic, pixel-accurate update to the **Toolfounder Compare** system matching the newly provided reference image (`Pricing Comparison` + `Quick Details` deep dive).

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following user preferences were confirmed and are established as core architectural requirements:
> - **Default Contenders**: Pre-load the exact 5 tools shown in the reference image: **ChatGPT**, **Claude**, **Gemini**, **Perplexity**, and **Midjourney** (supports 2–5 tools dynamically).
> - **View Hierarchy**: Render the reference design (**Pricing Comparison** + **Quick Details**) as the primary comparison experience, with a clean top toggle to access **AI Comparison** mode.
> - **Dynamic Version Intelligence**: The `Versions / Models` pill selector dynamically updates all specifications, capabilities, and context windows for any selected tool without reloading.

---

## 1. Overview & Core Concept

The updated Compare page delivers a **two-level intelligence experience**:
1. **Level 1 — Main Pricing Comparison**: Side-by-side comparison across 2–5 AI tools showing pricing models, recurring free plans, entry plan pricing, and dynamic `Best Value` indicators.
2. **Level 2 — Quick Details Intelligence Section**: Collapsible deep-dive panel for one selected tool at a time, featuring:
   - **Horizontal Tool Selector**: Real-time switching between selected tools.
   - **1. Versions / Models**: Interactive version pills (e.g., `[GPT-4o]`, `[GPT-4o mini]`, `[GPT-4]`, `[GPT-3.5]`) updating description, capability badges, and the 4-part specs panel (`Context window`, `Max output`, `Modalities`, `Best for`).
   - **2. Free Plan**: Two-column breakdown showing free tier features and exact usage limits.
   - **3. Paid Plans**: Plan tier cards (e.g. `Plus` with `Most Popular` badge, `Team`) with complete benefit checklists and direct CTA buttons.
   - **4. Intelligence / Work**: 5 metric cards covering `Reasoning & Problem Solving`, `Speed`, `Output Quality`, `Best for`, and `Limitations`.

---

## 2. User Experience & Visual Design

### Exact Visual Alignment with Reference Image

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│  TF Toolfounder   Home  Discover  [Compare (5)]  Pricing  Workflows  Workspace  Community   Q...   [A]│
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                        │
│   Pricing Comparison                                             [Monthly | Yearly] [USD ▼] [5 tools] │
│   Compare plans, starting prices, usage costs and value across...                                      │
│                                                                                                        │
│   ┌────────────────────────────────────────────────────────────────────────────────────────────────┐   │
│   │ Pricing Factor     │ 🟢 ChatGPT     │ 🟠 Claude     │ 🔵 Gemini [Best Value] │ 💠 Perplexity ... │   │
│   ├────────────────────┼───────────────┼───────────────┼────────────────────────┼──────────────────┤   │
│   │ Pricing Type ⓘ     │ Subscription  │ Subscription  │ Subscription           │ Subscription     │   │
│   ├────────────────────┼───────────────┼───────────────┼────────────────────────┼──────────────────┤   │
│   │ Free Plan ⓘ        │ ✓ Yes ($0/mo) │ ✓ Yes ($0/mo) │ ✓ Yes ($0/mo)          │ ✓ Yes ($0/mo)    │   │
│   ├────────────────────┼───────────────┼───────────────┼────────────────────────┼──────────────────┤   │
│   │ Basic / Entry ⓘ    │ $20/month     │ $20/month     │ $19.99/mo [BEST VALUE] │ $20/month        │   │
│   └────────────────────────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                                        │
│   Quick Details ⓘ                                                                                   ∨  │
│   ┌────────────────────────────────────────────────────────────────────────────────────────────────┐   │
│   │ [🟢 ChatGPT]  [🟠 Claude]  [🔵 Gemini]  [💠 Perplexity]  [⛵ Midjourney]                         │   │
│   ├────────────────────────────────────────────────────────────────────────────────────────────────┤   │
│   │ 🟢 ChatGPT — OpenAI • AI Chatbot • Conversational AI                                           │   │
│   │                                                                                                │   │
│   │ 1. Versions / Models                                                                           │   │
│   │ [GPT-4o] [GPT-4o mini] [GPT-4] [GPT-3.5]                                                      │   │
│   │ ┌──────────────────────────────────────────────┬─────────────────────────────────────────────┐ │   │
│   │ │ 🟢 GPT-4o [Latest]                           │ Context window: 128,000 tokens              │ │   │
│   │ │ Most capable model with advanced reasoning...│ Max output:     16,384 tokens               │ │   │
│   │ │ [Text+Image+Audio] [128K context] [High qual]│ Modalities:     Text, Image, Audio, Vision  │ │   │
│   │ └──────────────────────────────────────────────┴─────────────────────────────────────────────┘ │   │
│   │                                                                                                │   │
│   │ 2. Free Plan                                   │ 3. Paid Plans                                 │   │
│   │ Free ($0/month) — Checklist + Limits           │ Plus ($20/mo) [Most Popular] | Team ($25/mo)  │   │
│   │                                                                                                │   │
│   │ 4. Intelligence / Work                                                                         │   │
│   │ [Reasoning: Excellent] [Speed: Very Fast] [Quality: High] [Best for: 4 items] [Limits: 3 items]│   │
│   └────────────────────────────────────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Visual Styling Tokens
- **Canvas & Containers**: Crisp white table cards with subtle stone/blue-gray borders (`#DDD6C9`, `#E2E8F0`), soft background tints for first column (`#F8FAFC` / `#FAF6F0`), and dark charcoal typography (`#12100E`).
- **Accent Badges**:
  - `Best Value`: Light emerald green pill badge (`bg-emerald-100 text-emerald-800 border-emerald-300`).
  - `Latest`: Emerald badge beside active version name.
  - `Most Popular`: Sapphire blue badge on featured plan card.
- **Checkmarks & Icons**: Clean SVG checkmarks (`✓` in emerald-600, `✕` in rose-500).

---

## 3. Technical Architecture & Data Strategy

### Extended Data Model Schema (`src/data/comparisonData.ts`)
Each tool in `TOOL_COMPARISON_PROFILES` will provide rich, verified version arrays and structured intelligence metrics:
```typescript
interface ToolVersionDetail {
  id: string;
  name: string;
  badge?: string; // e.g. "Latest", "Fast", "Legacy"
  description: string;
  capabilities: string[];
  contextWindow: string;
  maxOutput: string;
  modalities: string;
  bestFor: string;
}

interface FreePlanDetail {
  title: string;
  price: string;
  features: { text: string; supported: boolean }[];
  usageLimits: string;
  cardRequired: string;
  includedModels: string;
}

interface PaidPlanDetail {
  id: string;
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaUrl?: string;
}

interface IntelligenceMetrics {
  reasoning: { title: string; rating: string; desc: string };
  speed: { title: string; rating: string; desc: string };
  quality: { title: string; rating: string; desc: string };
  bestForList: string[];
  limitationsList: string[];
}
```

Full profiles will be enriched for **ChatGPT**, **Claude**, **Gemini**, **Perplexity**, **Midjourney**, **Cursor**, **Sora**, **Runway**, and other tools so any 2–5 selected tools work dynamically.

---

## 4. Execution Steps

1. **Update Data Profiles (`src/data/comparisonData.ts`)**:
   - Seed complete multi-version arrays (`GPT-4o`, `GPT-4o mini`, `GPT-4`, `GPT-3.5` for ChatGPT; `Claude 3.5 Sonnet`, `Claude 3.5 Haiku`, `Claude 3 Opus` for Claude; `Gemini 1.5 Pro`, `Gemini 1.5 Flash` for Gemini; `Sonar Pro`, `Sonar` for Perplexity; `v6.1`, `Niji v6` for Midjourney).
   - Seed free plan checklist, paid plan cards, and 5-factor intelligence metrics for all tools.
2. **Build Main Pricing Comparison Table (`src/components/compare/ReferencePricingTable.tsx`)**:
   - Header row with tool logos, names, and dynamic `Best Value` badge (Gemini highlighted as best value when present).
   - Rows: `Pricing Type ⓘ`, `Free Plan ⓘ`, `Basic / Entry Plan ⓘ` with green checkmarks and subtle pricing notes.
   - Top controls: `[ Monthly | Yearly ]`, `[ USD ▼ ]`, `[ 5 tools • $/month ]`.
3. **Build Quick Details Intelligence Card (`src/components/compare/ReferenceQuickDetails.tsx`)**:
   - Collapsible header with chevron toggle (`Quick Details ⓘ`).
   - Horizontal tool selector tabs with logo, name, and active ring state.
   - Selected tool header with brand logo, name, and provider/role line.
   - **Section 1 (Versions / Models)**: Horizontal version pills, model summary box with badges, and right-hand specs grid (`Context window`, `Max output`, `Modalities`, `Best for`).
   - **Section 2 (Free Plan)**: 2-column layout with free feature checklist and limits box.
   - **Section 3 (Paid Plans)**: Compact plan cards (`Plus`, `Team`) with feature lists and CTA buttons (`Get Plus`, `Get Team`).
   - **Section 4 (Intelligence / Work)**: 5-card grid for `Reasoning`, `Speed`, `Output Quality`, `Best for`, and `Limitations`.
4. **Update Compare View Layout & Seed Defaults (`src/components/CompareView.tsx`)**:
   - Seed initial tools: `chatgpt`, `claude-3-5-sonnet`, `gemini-1-5-pro`, `perplexity-ai`, `midjourney-v6`.
   - Update Compare page header to render the reference layout directly at the top with an unobtrusive mode pill switch for AI Comparison.
5. **Verify Compilation & Dev Server**:
   - Run `lint_applet` and `compile_applet` to ensure zero errors.

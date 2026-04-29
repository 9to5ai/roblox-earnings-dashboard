# RBLX Earnings Dashboard

Purpose-built Next.js dashboard for monitoring Roblox Corporation (RBLX) before, during, and after earnings.

## Features

- **Earnings Setup Score (0-100)**: Weighted multi-factor scoring engine covering 9 components
- **Key Metrics Table**: 30+ metrics across growth, users, engagement, monetisation, profitability, creator economy, platform expansion, safety, and sentiment
- **Scenario Engine**: Enter actual earnings results → get beat/meet/miss + updated score
- **Earnings Preview Checklist**: Must-have, bullish surprises, and red flags
- **Charts**: 12 trend charts (revenue, bookings, DAUs, hours, ABPDAU, payers, EBITDA, FCF, DevEx, share price, score)
- **Catalyst Timeline**: Upcoming and recent catalysts with impact and direction
- **Red Flag Radar**: 12 risk categories with severity × trend × evidence × mitigants
- **Insider Sales Monitor**: With pressure score and 10b5-1 analysis
- **Admin Panel**: Manual update UI at `/admin` for post-earnings data updates

## Tech Stack

- Next.js 15 + React 19
- TypeScript
- Tailwind CSS
- Custom shadcn/ui-style components (no CLI required)
- Recharts

## Getting Started

```bash
cd roblox-earnings-dashboard
npm install
npm run dev
```

Open http://localhost:3000

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main dashboard
│   ├── admin/page.tsx    # Manual update panel
│   └── globals.css        # Global styles
├── components/
│   ├── ui/               # Base UI components (Card, Badge, Progress, Table)
│   └── sections/         # Dashboard sections
│       ├── HeaderPanel.tsx
│       ├── EarningsSetupScoreCard.tsx
│       ├── KeyMetricsTable.tsx
│       ├── EarningsPreviewChecklist.tsx
│       ├── ScenarioEngine.tsx
│       ├── ChartsSection.tsx
│       ├── CatalystTimeline.tsx
│       ├── RedFlagRadar.tsx
│       └── InsiderSalesMonitor.tsx
├── data/
│   └── mockData.ts       # All data lives here — update this file
├── lib/
│   ├── utils.ts          # Formatting, color helpers
│   └── scoring.ts        # Scoring engine + scenario analysis
└── types/
    └── index.ts          # TypeScript interfaces
```

## How to Update Data After Earnings

### Option 1: Edit `src/data/mockData.ts`

All data lives in `mockData.ts`. After earnings:

1. Update `companyProfile.currentPrice` and `marketCap`
2. Update `preEarningsScore` component scores (or let the scoring engine recalculate)
3. Update `keyMetrics` with actual values
4. Add the new quarter to `earningsEvents`
5. Update `chartData` with the new quarter's data point
6. Add earnings call notes to `earningsCallNotes`
7. Add any new catalysts/risks/insider sales

### Option 2: Use the Admin Panel

Navigate to `/admin` to use the UI forms. Changes are client-side only — to persist connect to a backend or export the JSON.

### Option 3: Replace with API calls

Create a data service at `src/lib/dataService.ts` that returns the same TypeScript types. Swap imports in `page.tsx`. No component changes needed.

## The Scoring Model

The 0-100 Earnings Setup Score is calculated from 9 weighted components. Weights are configurable.

| Component | Weight | What It Measures |
|---|---|---|
| Bookings Growth | 20% | YoY growth, beat vs consensus, vs guidance |
| DAU Growth | 15% | YoY growth, 13+ growth, international growth |
| Engagement | 15% | Hours growth, hours/DAU trend |
| Monetisation | 15% | ABPDAU, payer growth, conversion trends |
| Profitability | 15% | EBITDA margin, FCF, SBC as % of revenue |
| Creator Economy | 5% | DevEx fees, creator payout trends, marketplace health |
| Advertising | 5% | Ad revenue traction, brand partnerships, AI tools |
| Safety / Trust | 5% | Safety incident trends, regulatory actions |
| Price / Sentiment | 5% | Recent price action, analyst revisions, valuation |

See `src/lib/scoring.ts` for the full algorithm. Each component score (0-100) is calculated from specific input parameters — not manually typed.

## Disclaimer

This dashboard is for informational and research purposes only. Not financial advice.

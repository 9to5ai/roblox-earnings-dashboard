# Data Layer Guide

All Roblox data lives in this file. Update it after each earnings release.

## Quick Update Checklist

After each earnings release, update these in order:

### 1. `companyProfile` — Top of file
- `currentPrice`: closing price on earnings day
- `marketCap`: current shares outstanding × price
- `lastUpdated`: today's date

### 2. `preEarningsScore` — Scoring components
Update each component's:
- `value`: new score (0-100)
- `trend`: 'improving' | 'stable' | 'worsening'
- `explanation`: updated text with new numbers

The `overall` score and `band` will auto-update if you import `calculateEarningsSetupScore` and run it with the new inputs. See `scoring.ts`.

### 3. `keyMetrics` — All metric rows
Update the `currentValue`, `trend`, `confidence`, and `notes` fields for metrics that were reported.

Key metrics to update after Q1 2026 earnings:
- revenue, revenue_yoy
- bookings, bookings_yoy, bookings_vs_consensus, bookings_vs_guidance
- dau, dau_yoy, age_13_plus_growth, intl_growth
- hours_engaged, hours_per_dau
- abpdau, monthly_unique_payers, payer_conversion
- adjusted_ebitda_margin, operating_cash_flow, free_cash_flow, sbc_revenue_ratio
- advertising_revenue, brand_partnerships
- safety_incidents, regulatory_actions
- price_change_1m, analyst_rev, ev_bookings

### 4. `earningsEvents` — Add the new quarter
Prepend a new entry for Q1 2026:
```typescript
{
  id: 'q1-2026',
  quarter: 'Q1',
  year: 2026,
  earningsDate: '2026-05-07',
  callTime: '5:00 PM ET',
  revenue: 2_340_000_000,       // actual
  revenueConsensus: 2_310_000_000,
  bookings: 802_000_000,
  bookingsConsensus: 795_000_000,
  bookingsGuidance: 770_000_000, // what they guided
  dau: 91_000_000,
  hoursEngaged: 17_500_000_000,
  abpdau: 4.18,
  monthlyUniquePayers: 8_400_000,
  adjustedEbitda: 410_000_000,
  operatingCashFlow: 520_000_000,
  freeCashFlow: 430_000_000,
  netLoss: -150_000_000,
  status: 'reported',
},
```

### 5. `chartData` — Add new quarter to each series
Append to each array in `chartData`:
```typescript
{ date: 'Q1 2026', value: 2.34, label: '$2.34B' }, // revenue
{ date: 'Q1 2026', value: 0.80, label: '$0.80B' }, // bookings
{ date: 'Q1 2026', value: 91, label: '91M' },     // dau
// ... etc
```

### 6. `earningsCallNotes` — Add new note
```typescript
'q1-2026': 'Key takeaways from Q1 2026 call...',
```

### 7. `catalysts` — Add any new catalysts
Add new items at the top with current dates.

### 8. `risks` — Update any changed risks
Update severity, trend, evidence, or mitigants for risks that changed.

### 9. `insiderSales` — Add any new insider sales
Add recent transactions. Calculate new Insider Selling Pressure Score.

## Data Types

All types are in `src/types/index.ts`. The key types:
- `CompanyProfile` — basic info
- `EarningsSetupScore` — the score object
- `Metric` — key metric rows
- `EarningsEvent` — quarterly results
- `InsiderSale` — insider transaction
- `Catalyst` — upcoming event
- `Risk` — risk item
- `ChartDataPoint` — time series data point
- `ScenarioInput` — post-earnings inputs

## Connecting to a Real API

Replace the import in `page.tsx`:
```typescript
// FROM:
import { companyProfile, preEarningsScore, keyMetrics, ... } from '@/data/mockData';

// TO:
import { dataService } from '@/lib/dataService';

// Then in your component:
const { data } = useData(); // your custom hook that calls dataService
```

`dataService.ts` should return the same shape as `mockData.ts` exports.

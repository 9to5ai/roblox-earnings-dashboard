'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { preEarningsScore } from '@/data/mockData';
import { getScoreColor, getScoreBgColor, getTrendColor, getTrendIcon } from '@/lib/utils';
import { ComponentScore } from '@/types';

type ScoreComponentKey = 'bookingsGrowth' | 'dauGrowth' | 'engagement' | 'monetisation' | 'profitability' | 'creatorEconomy' | 'advertising' | 'safetyRisk' | 'priceAction';

const COMPONENT_LABELS: Record<ScoreComponentKey, string> = {
  bookingsGrowth: 'Bookings Growth',
  dauGrowth: 'DAU Growth',
  engagement: 'Engagement',
  monetisation: 'Monetisation',
  profitability: 'Profitability',
  creatorEconomy: 'Creator Economy',
  advertising: 'Advertising / Platform',
  safetyRisk: 'Safety / Trust',
  priceAction: 'Price / Sentiment',
};

const COMPONENT_WEIGHTS: Record<ScoreComponentKey, string> = {
  bookingsGrowth: '20%',
  dauGrowth: '15%',
  engagement: '15%',
  monetisation: '15%',
  profitability: '15%',
  creatorEconomy: '5%',
  advertising: '5%',
  safetyRisk: '5%',
  priceAction: '5%',
};

function ComponentCard({ name, score, weight }: { name: string; score: ComponentScore; weight: string }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-200">{name}</span>
          <span className="text-xs text-slate-600">{weight}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-lg font-bold font-mono ${getScoreColor(score.value)}`}>{score.value}</span>
          <span className={`text-sm ${getTrendColor(score.trend)}`}>{getTrendIcon(score.trend)}</span>
        </div>
      </div>
      <Progress value={score.value} className="h-1.5" />
      <div className="space-y-1">
        <p className="text-xs text-slate-500">{score.explanation}</p>
        <div className="grid grid-cols-3 gap-1 text-xs">
          <div className="rounded bg-emerald-500/10 px-1.5 py-1 text-emerald-400">
            <div className="text-[10px] text-slate-500 mb-0.5">Bull</div>
            {score.bullInterpretation}
          </div>
          <div className="rounded bg-slate-700/50 px-1.5 py-1 text-slate-400">
            <div className="text-[10px] text-slate-600 mb-0.5">Base</div>
            {score.baseInterpretation}
          </div>
          <div className="rounded bg-red-500/10 px-1.5 py-1 text-red-400">
            <div className="text-[10px] text-slate-500 mb-0.5">Bear</div>
            {score.bearInterpretation}
          </div>
        </div>
        <div className="rounded bg-yellow-500/10 px-2 py-1">
          <span className="text-[10px] text-yellow-500 font-medium">📌 What needs to happen: </span>
          <span className="text-xs text-yellow-400">{score.whatNeedsToHappen}</span>
        </div>
      </div>
    </div>
  );
}

export function EarningsSetupScoreCard() {
  const score = preEarningsScore;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>🎯 Roblox Earnings Setup Score</CardTitle>
            <p className="text-sm text-slate-400 mt-1">Weighted multi-factor score — not manually set</p>
          </div>
          <div className={`text-center rounded-xl border px-5 py-3 ${getScoreBgColor(score.overall)}`}>
            <div className={`text-4xl font-bold font-mono ${getScoreColor(score.overall)}`}>{score.overall}</div>
            <div className={`text-xs font-medium mt-1 ${getScoreColor(score.overall)}`}>{score.band}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Component breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {(Object.keys(score.components) as ScoreComponentKey[]).map((key) => (
            <ComponentCard
              key={key}
              name={COMPONENT_LABELS[key]}
              score={score.components[key]}
              weight={COMPONENT_WEIGHTS[key]}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
          <span>↑ Improving</span>
          <span>→ Stable</span>
          <span>↓ Worsening</span>
          <span className="ml-auto">
            Last updated: {new Date(score.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { companyProfile, preEarningsScore } from '@/data/mockData';
import { formatCurrency, formatNumber, daysUntil, getScoreColor, getScoreBgColor, getStatusColor } from '@/lib/utils';

function getDashboardStatus(score: number): 'Bullish' | 'Neutral' | 'Bearish' | 'Watch closely' {
  if (score >= 70) return 'Bullish';
  if (score >= 55) return 'Watch closely';
  if (score >= 45) return 'Neutral';
  return 'Bearish';
}

export function HeaderPanel() {
  const daysToEarnings = daysUntil(companyProfile.nextEarningsDate);
  const status = getDashboardStatus(preEarningsScore.overall);
  const priceChange1d = 2.3; // Mock

  return (
    <div className="space-y-4">
      {/* Main header row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white">{companyProfile.name}</h1>
            <Badge variant="outline" className="font-mono text-sm">{companyProfile.ticker}</Badge>
            <Badge variant="outline" className="text-xs">{companyProfile.exchange}</Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>Next earnings: <span className="text-slate-200">{companyProfile.nextEarningsDate}</span></span>
            <span>Call: <span className="text-slate-200">{companyProfile.earningsCallTime}</span></span>
            <span className={daysToEarnings <= 7 ? 'text-yellow-400 font-medium' : ''}>
              {daysToEarnings <= 0 ? 'EARNINGS TODAY' : `${daysToEarnings} days to earnings`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-3xl font-bold text-white font-mono">${companyProfile.currentPrice.toFixed(2)}</div>
            <div className={`text-sm font-medium ${priceChange1d >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {priceChange1d >= 0 ? '+' : ''}{priceChange1d.toFixed(2)} ({priceChange1d >= 0 ? '+' : ''}6.3% 1D)
            </div>
          </div>
          <Badge
            className={`text-sm px-3 py-1 border ${getStatusColor(status)}`}
          >
            {status}
          </Badge>
        </div>
      </div>

      {/* Key baseline stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Market Cap', value: formatCurrency(companyProfile.marketCap) },
          { label: 'Enterprise Value', value: formatCurrency(companyProfile.enterpriseValue) },
          { label: 'Setup Score', value: `${preEarningsScore.overall}/100`, highlight: true },
          { label: 'Score Band', value: preEarningsScore.band, small: true },
          { label: 'DAUs', value: '~88M' },
          { label: 'Hours Engaged', value: '~17B hrs' },
          { label: 'Adj EBITDA Margin', value: '~18%' },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-lg border border-slate-800 bg-slate-900/60 p-3 ${stat.highlight ? 'ring-1 ring-slate-700' : ''}`}>
            <div className="text-xs text-slate-500 mb-1">{stat.label}</div>
            <div className={`font-semibold ${stat.small ? 'text-xs text-slate-300' : 'text-sm text-white'}`}>{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

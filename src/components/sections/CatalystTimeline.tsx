'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { catalysts } from '@/data/mockData';
import { getDirectionColor } from '@/lib/utils';

const TYPE_COLORS: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'neutral'> = {
  earnings: 'success',
  product: 'neutral',
  regulatory: 'warning',
  partnership: 'success',
  analyst: 'neutral',
  platform: 'default',
  safety: 'warning',
  financial: 'default',
  other: 'neutral',
};

const TYPE_LABELS: Record<string, string> = {
  earnings: 'Earnings',
  product: 'Product',
  regulatory: 'Regulatory',
  partnership: 'Partnership',
  analyst: 'Analyst',
  platform: 'Platform',
  safety: 'Safety',
  financial: 'Financial',
  other: 'Other',
};

const IMPACT_ORDER = { High: 0, Medium: 1, Low: 2 } as const;

export function CatalystTimeline() {
  const sorted = [...catalysts].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateA - dateB;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>🚀 Catalyst Timeline</CardTitle>
        <p className="text-sm text-slate-400 mt-1">Upcoming and recent catalysts — ordered by date</p>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-slate-800" />

          <div className="space-y-4">
            {sorted.map((catalyst, i) => (
              <div key={catalyst.id} className="relative flex gap-4">
                {/* Dot */}
                <div className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold
                  ${catalyst.direction === 'Bullish' ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' :
                    catalyst.direction === 'Bearish' ? 'border-red-500 bg-red-500/20 text-red-400' :
                    'border-yellow-500 bg-yellow-500/20 text-yellow-400'}`}
                >
                  {i + 1}
                </div>

                <div className="flex-1 rounded-lg border border-slate-800 bg-slate-900/40 p-3 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs text-slate-500 font-mono">{catalyst.date}</span>
                    <Badge variant={TYPE_COLORS[catalyst.type] ?? 'neutral'} className="text-xs">
                      {TYPE_LABELS[catalyst.type] ?? catalyst.type}
                    </Badge>
                    <Badge variant={catalyst.potentialImpact === 'High' ? 'danger' : catalyst.potentialImpact === 'Medium' ? 'warning' : 'neutral'} className="text-xs">
                      {catalyst.potentialImpact} Impact
                    </Badge>
                    <span className={`text-xs font-medium ${getDirectionColor(catalyst.direction as 'Bullish' | 'Bearish' | 'Mixed')}`}>
                      {catalyst.direction}
                    </span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium mb-1">{catalyst.description}</p>
                  {catalyst.notes && (
                    <p className="text-xs text-slate-500">{catalyst.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

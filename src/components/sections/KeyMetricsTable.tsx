'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { keyMetrics } from '@/data/mockData';
import { getTrendColor, getTrendIcon } from '@/lib/utils';

const CATEGORY_ORDER = ['Growth', 'Users', 'Engagement', 'Monetisation', 'Profitability', 'Creator Economy', 'Platform Expansion', 'Safety & Regulation', 'Market / Sentiment'];

function getMetricBadge(trend: string, currentValue: string, bullishThreshold: string, bearishThreshold: string): { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' } {
  // Simple logic — in production this would parse the strings
  if (trend === 'improving') return { label: '↑ Improving', variant: 'success' };
  if (trend === 'worsening') return { label: '↓ Worsening', variant: 'danger' };
  if (trend === 'mixed') return { label: '↔ Mixed', variant: 'warning' };
  return { label: '→ Stable', variant: 'neutral' };
}

export function KeyMetricsTable() {
  const grouped = CATEGORY_ORDER.map(cat => ({
    category: cat,
    metrics: keyMetrics.filter(m => m.category === cat),
  })).filter(g => g.metrics.length > 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>📊 Key Metrics</CardTitle>
            <p className="text-sm text-slate-400 mt-1">What matters most for Roblox — thresholds are directional guides, not hard targets</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-slate-800 hover:bg-transparent">
                <TableHead className="w-[180px]">Metric</TableHead>
                <TableHead className="w-[200px]">Why It Matters</TableHead>
                <TableHead>Current</TableHead>
                <TableHead>Bullish</TableHead>
                <TableHead>Bearish</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grouped.map(({ category, metrics }) => (
                <>
                  <TableRow key={`cat-${category}`} className="border-slate-800/50 bg-slate-800/20 hover:bg-slate-800/30">
                    <TableCell colSpan={8} className="font-semibold text-slate-300 text-xs uppercase tracking-wider">
                      {category}
                    </TableCell>
                  </TableRow>
                  {metrics.map((metric) => {
                    const badge = getMetricBadge(metric.trend, String(metric.currentValue), String(metric.bullishThreshold), String(metric.bearishThreshold));
                    return (
                      <TableRow key={metric.id}>
                        <TableCell className="font-medium text-slate-200 text-xs">{metric.name}</TableCell>
                        <TableCell className="text-xs text-slate-500 max-w-[200px]">{metric.whyItMatters}</TableCell>
                        <TableCell className="font-mono text-xs text-white">{metric.currentValue}</TableCell>
                        <TableCell className="font-mono text-xs text-emerald-400">{metric.bullishThreshold}</TableCell>
                        <TableCell className="font-mono text-xs text-red-400">{metric.bearishThreshold}</TableCell>
                        <TableCell>
                          <Badge variant={badge.variant} className="text-xs">{badge.label}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={metric.confidence === 'high' ? 'success' : metric.confidence === 'medium' ? 'warning' : 'danger'}
                            className="text-xs"
                          >
                            {metric.confidence}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-slate-500 max-w-[200px]">{metric.notes}</TableCell>
                      </TableRow>
                    );
                  })}
                </>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="p-4 text-xs text-slate-600">
          Last updated: {keyMetrics[0]?.lastUpdated} · Confidence levels reflect data availability and disclosure quality
        </div>
      </CardContent>
    </Card>
  );
}

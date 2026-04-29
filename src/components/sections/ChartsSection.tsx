'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { chartData } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';

const CHART_COLORS = {
  primary: '#6366f1',
  secondary: '#22d3ee',
  tertiary: '#f472b6',
  quaternary: '#34d399',
  muted: '#64748b',
};

interface ChartConfig {
  key: string;
  title: string;
  type: 'line' | 'area' | 'bar';
  color: string;
  yAxisLabel?: string;
  formatValue?: (v: number) => string;
}

const CHARTS: ChartConfig[] = [
  { key: 'revenue', title: 'Revenue ($B)', type: 'bar', color: CHART_COLORS.primary, formatValue: (v) => `$${v.toFixed(2)}B` },
  { key: 'bookings', title: 'Bookings ($B)', type: 'bar', color: CHART_COLORS.secondary, formatValue: (v) => `$${v.toFixed(2)}B` },
  { key: 'dau', title: 'DAUs (M)', type: 'area', color: CHART_COLORS.quaternary, formatValue: (v) => `${v}M` },
  { key: 'hoursEngaged', title: 'Hours Engaged (B)', type: 'area', color: CHART_COLORS.primary },
  { key: 'hoursPerDau', title: 'Hours per DAU', type: 'line', color: CHART_COLORS.tertiary, formatValue: (v) => `${v.toFixed(2)}h` },
  { key: 'abpdau', title: 'ABPDAU ($)', type: 'line', color: CHART_COLORS.quaternary, formatValue: (v) => `$${v.toFixed(2)}` },
  { key: 'monthlyPayers', title: 'Monthly Unique Payers (M)', type: 'area', color: CHART_COLORS.secondary },
  { key: 'adjustedEbitda', title: 'Adjusted EBITDA ($M)', type: 'bar', color: CHART_COLORS.quaternary, formatValue: (v) => `$${v}M` },
  { key: 'freeCashFlow', title: 'Free Cash Flow ($M)', type: 'bar', color: CHART_COLORS.quaternary, formatValue: (v) => `$${v}M` },
  { key: 'devexFees', title: 'Developer Exchange Fees ($M)', type: 'bar', color: CHART_COLORS.tertiary, formatValue: (v) => `$${v}M` },
  { key: 'sharePrice', title: 'Share Price ($)', type: 'line', color: CHART_COLORS.primary, formatValue: (v) => `$${v.toFixed(2)}` },
  { key: 'earningsSetupScore', title: 'Earnings Setup Score', type: 'line', color: CHART_COLORS.quaternary, formatValue: (v) => `${v}` },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900/95 px-3 py-2 text-xs shadow-xl">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="font-mono text-white font-medium">
          {typeof entry.value === 'number' && entry.value > 100
            ? `$${(entry.value / 1000).toFixed(2)}B`
            : typeof entry.value === 'number' && entry.value > 10
            ? `$${entry.value.toFixed(0)}M`
            : entry.value.toFixed(2)}
        </p>
      ))}
    </div>
  );
};

function ChartCard({ chart }: { chart: ChartConfig }) {
  const data = chartData[chart.key] ?? [];
  if (!data.length) return null;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{chart.title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ResponsiveContainer width="100%" height={180}>
          {chart.type === 'bar' ? (
            <BarChart data={data} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill={chart.color} radius={[3, 3, 0, 0]} />
            </BarChart>
          ) : chart.type === 'area' ? (
            <AreaChart data={data} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${chart.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chart.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chart.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke={chart.color} fill={`url(#grad-${chart.key})`} strokeWidth={2} dot={false} />
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 2, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="value" stroke={chart.color} strokeWidth={2} dot={{ r: 3, fill: chart.color }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function ChartsSection() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CHARTS.slice(0, 6).map((chart) => (
          <ChartCard key={chart.key} chart={chart} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CHARTS.slice(6).map((chart) => (
          <ChartCard key={chart.key} chart={chart} />
        ))}
      </div>
    </div>
  );
}

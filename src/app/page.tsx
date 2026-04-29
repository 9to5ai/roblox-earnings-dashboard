'use client';

import { HeaderPanel } from '@/components/sections/HeaderPanel';
import { EarningsSetupScoreCard } from '@/components/sections/EarningsSetupScoreCard';
import { KeyMetricsTable } from '@/components/sections/KeyMetricsTable';
import { EarningsPreviewChecklist } from '@/components/sections/EarningsPreviewChecklist';
import { ScenarioEngine } from '@/components/sections/ScenarioEngine';
import { CatalystTimeline } from '@/components/sections/CatalystTimeline';
import { RedFlagRadar } from '@/components/sections/RedFlagRadar';
import { InsiderSalesMonitor } from '@/components/sections/InsiderSalesMonitor';
import { ChartsSection } from '@/components/sections/ChartsSection';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { companyProfile, earningsCallNotes, sourceLinks } from '@/data/mockData';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950/20 via-transparent to-slate-950/50 pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ── Header ─────────────────────────────────────────── */}
        <HeaderPanel />

        {/* ── Section 1: Earnings Setup Score ────────────────── */}
        <EarningsSetupScoreCard />

        {/* ── Section 2: Charts ──────────────────────────────── */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            📈 Trends
            <span className="text-xs font-normal text-slate-500">Quarterly data · Mock initial data — replace via data layer</span>
          </h2>
          <ChartsSection />
        </div>

        {/* ── Section 3: Key Metrics Table ───────────────────── */}
        <KeyMetricsTable />

        {/* ── Section 4: Scenario Engine ─────────────────────── */}
        <ScenarioEngine />

        {/* ── Section 5: Earnings Preview Checklist ─────────── */}
        <EarningsPreviewChecklist />

        {/* ── Section 6: Catalyst Timeline ───────────────────── */}
        <CatalystTimeline />

        {/* ── Section 7: Red Flag Radar ─────────────────────── */}
        <RedFlagRadar />

        {/* ── Section 8: Insider Sales Monitor ────────────────── */}
        <InsiderSalesMonitor />

        {/* ── Section 9: Earnings Call Notes ──────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle>📝 Earnings Call Notes</CardTitle>
            <p className="text-sm text-slate-400 mt-1">Key takeaways from previous earnings calls — add new notes after each call</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(earningsCallNotes).map(([quarter, note]) => (
                <div key={quarter} className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
                  <div className="text-xs font-mono text-slate-500 mb-2">{quarter.toUpperCase().replace('-', ' ')}</div>
                  <p className="text-sm text-slate-300 leading-relaxed">{note}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ── Section 10: Sources ────────────────────────────── */}
        <Card>
          <CardHeader>
            <CardTitle>🔗 Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {sourceLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <span>{link.name}</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ── Footer ─────────────────────────────────────────── */}
        <div className="text-center py-4 text-xs text-slate-600">
          <p>RBLX Earnings Dashboard · Last data refresh: {companyProfile.lastUpdated}</p>
          <p className="mt-1">This dashboard is for informational purposes only. Not financial advice.</p>
        </div>

      </div>
    </div>
  );
}

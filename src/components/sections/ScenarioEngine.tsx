'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { preEarningsScore } from '@/data/mockData';
import { runScenarioAnalysis } from '@/lib/scoring';
import { ScenarioInput } from '@/types';

export function ScenarioEngine() {
  const [results, setResults] = useState<ReturnType<typeof runScenarioAnalysis> | null>(null);
  const [loading, setLoading] = useState(false);
  const [inputs, setInputs] = useState<ScenarioInput>({
    safetyCommentaryQuality: 'adequate',
    advertisingCommentaryQuality: 'adequate',
  });

  function handleRun() {
    setLoading(true);
    // Small delay to show loading state
    setTimeout(() => {
      const result = runScenarioAnalysis(inputs, preEarningsScore);
      setResults(result);
      setLoading(false);
    }, 100);
  }

  function handleReset() {
    setResults(null);
    setInputs({
      safetyCommentaryQuality: 'adequate',
      advertisingCommentaryQuality: 'adequate',
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>🎲 Scenario Engine</CardTitle>
        <p className="text-sm text-slate-400 mt-1">Enter actual earnings results to generate post-earnings analysis and updated score</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Input form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <InputField
              label="Actual Bookings ($M)"
              value={inputs.actualBookings}
              onChange={(v) => setInputs({ ...inputs, actualBookings: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 810"
              hint="Quarterly bookings in millions"
            />
            <InputField
              label="Consensus Bookings ($M)"
              value={inputs.consensusBookings}
              onChange={(v) => setInputs({ ...inputs, consensusBookings: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 793"
              hint="Street consensus"
            />
            <InputField
              label="Management Guidance ($M)"
              value={inputs.managementGuidance}
              onChange={(v) => setInputs({ ...inputs, managementGuidance: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 795"
              hint="Prior guidance"
            />
            <InputField
              label="Actual DAUs (M)"
              value={inputs.actualDau}
              onChange={(v) => setInputs({ ...inputs, actualDau: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 91"
            />
            <InputField
              label="Expected DAUs (M)"
              value={inputs.expectedDau}
              onChange={(v) => setInputs({ ...inputs, expectedDau: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 88"
            />
            <InputField
              label="Actual Hours Engaged (B)"
              value={inputs.actualHoursEngaged}
              onChange={(v) => setInputs({ ...inputs, actualHoursEngaged: v ? Number(v) * 1e9 : undefined })}
              placeholder="e.g. 17.5"
            />
            <InputField
              label="Expected Hours Engaged (B)"
              value={inputs.expectedHoursEngaged}
              onChange={(v) => setInputs({ ...inputs, expectedHoursEngaged: v ? Number(v) * 1e9 : undefined })}
              placeholder="e.g. 16.5"
            />
            <InputField
              label="ABPDAU ($)"
              value={inputs.actualAbpdau}
              onChange={(v) => setInputs({ ...inputs, actualAbpdau: v ? Number(v) : undefined })}
              placeholder="e.g. 4.15"
            />
            <InputField
              label="Monthly Unique Payers (M)"
              value={inputs.monthlyUniquePayers}
              onChange={(v) => setInputs({ ...inputs, monthlyUniquePayers: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 8.5"
            />
            <InputField
              label="Free Cash Flow ($M)"
              value={inputs.freeCashFlow}
              onChange={(v) => setInputs({ ...inputs, freeCashFlow: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 420"
              hint="Can be negative"
            />
            <InputField
              label="Actual Revenue ($M)"
              value={inputs.actualRevenue}
              onChange={(v) => setInputs({ ...inputs, actualRevenue: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 2400"
            />
            <InputField
              label="Consensus Revenue ($M)"
              value={inputs.consensusRevenue}
              onChange={(v) => setInputs({ ...inputs, consensusRevenue: v ? Number(v) * 1e6 : undefined })}
              placeholder="e.g. 2270"
            />
          </div>

          {/* Commentary quality selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 font-medium mb-2 block">Safety / Regulatory Commentary</label>
              <div className="flex gap-2">
                {(['strong', 'adequate', 'weak', 'none'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setInputs({ ...inputs, safetyCommentaryQuality: opt })}
                    className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
                      inputs.safetyCommentaryQuality === opt
                        ? opt === 'strong' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                        : opt === 'adequate' ? 'bg-slate-700 border-slate-600 text-slate-300'
                        : opt === 'weak' ? 'bg-red-500/20 border-red-500/40 text-red-400'
                        : 'bg-slate-800 border-slate-700 text-slate-500'
                        : 'bg-slate-800 border-slate-700 text-slate-500 hover:bg-slate-700'
                    }`}
                  >
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-medium mb-2 block">Advertising / Commerce Commentary</label>
              <div className="flex gap-2">
                {(['strong', 'adequate', 'weak', 'none'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setInputs({ ...inputs, advertisingCommentaryQuality: opt })}
                    className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
                      inputs.advertisingCommentaryQuality === opt
                        ? opt === 'strong' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                        : opt === 'adequate' ? 'bg-slate-700 border-slate-600 text-slate-300'
                        : opt === 'weak' ? 'bg-red-500/20 border-red-500/40 text-red-400'
                        : 'bg-slate-800 border-slate-700 text-slate-500'
                        : 'bg-slate-800 border-slate-700 text-slate-500 hover:bg-slate-700'
                    }`}
                  >
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleRun}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors disabled:opacity-50"
            >
              {loading ? 'Running...' : 'Run Scenario Analysis'}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium border border-slate-700 transition-colors"
            >
              Reset
            </button>
          </div>

          {/* Results */}
          {results && (
            <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <div className="flex items-center gap-3">
                <Badge
                  variant={results.result === 'Bull' ? 'success' : results.result === 'Bear' ? 'danger' : 'neutral'}
                  className="text-sm px-3 py-1"
                >
                  {results.result} Case
                </Badge>
                <Badge variant={results.bookingsBeat === 'beat' ? 'success' : results.bookingsBeat === 'miss' ? 'danger' : 'neutral'}>
                  Bookings: {results.bookingsBeat}
                </Badge>
                <div className="ml-auto text-sm text-slate-400">
                  Pre Score: {preEarningsScore.overall} →{' '}
                  <span className="text-white font-mono font-semibold">{results.updatedScore}</span>
                </div>
              </div>

              <div className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed">
                {results.interpretation}
              </div>

              {results.whatChanged.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">What Changed</h5>
                  <div className="space-y-1">
                    {results.whatChanged.map((change, i) => (
                      <div key={i} className="text-sm text-slate-300">• {change}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function InputField({ label, value, onChange, placeholder, hint }: {
  label: string; value?: number; onChange: (v: string) => void; placeholder: string; hint?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs text-slate-400 font-medium">{label}</label>
      <input
        type="number"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
      />
      {hint && <p className="text-[10px] text-slate-600">{hint}</p>}
    </div>
  );
}

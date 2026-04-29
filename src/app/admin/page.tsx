'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { companyProfile, keyMetrics, catalysts, risks, insiderSales, earningsCallNotes } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';

export default function AdminPage() {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'price' | 'metrics' | 'catalysts' | 'risks' | 'notes'>('price');

  function handleSave() {
    // In production this would write to a JSON file or localStorage
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">⚙️ Manual Update Panel</h1>
            <p className="text-sm text-slate-400 mt-1">Update data after earnings — changes are client-side only (connect to a backend for persistence)</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 text-sm hover:bg-slate-700 transition-colors"
            >
              ← Back to Dashboard
            </a>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
            >
              {saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-2 border-b border-slate-800 pb-2">
          {[
            { key: 'price', label: '💰 Price & Profile' },
            { key: 'metrics', label: '📊 Metrics' },
            { key: 'catalysts', label: '🚀 Catalysts' },
            { key: 'risks', label: '🚨 Risks' },
            { key: 'notes', label: '📝 Call Notes' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-slate-800 text-white border border-slate-700 border-b-slate-800'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Price & Profile Tab */}
        {activeTab === 'price' && (
          <Card>
            <CardHeader>
              <CardTitle>💰 Current Price & Company Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Current Price ($)', id: 'currentPrice', type: 'number', value: companyProfile.currentPrice, step: 0.01 },
                  { label: 'Market Cap ($B)', id: 'marketCap', type: 'number', value: companyProfile.marketCap / 1e9, step: 0.1 },
                  { label: 'Enterprise Value ($B)', id: 'enterpriseValue', type: 'number', value: companyProfile.enterpriseValue / 1e9, step: 0.1 },
                  { label: 'Next Earnings Date', id: 'nextEarningsDate', type: 'date', value: companyProfile.nextEarningsDate },
                  { label: 'Earnings Call Time', id: 'earningsCallTime', type: 'text', value: companyProfile.earningsCallTime },
                ].map(field => (
                  <div key={field.id} className="space-y-1">
                    <label className="text-xs text-slate-400 font-medium">{field.label}</label>
                    <input
                      type={field.type}
                      defaultValue={field.value as string | number}
                      step={field.step}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Metrics Tab */}
        {activeTab === 'metrics' && (
          <Card>
            <CardHeader>
              <CardTitle>📊 Key Metrics Editor</CardTitle>
              <p className="text-sm text-slate-400 mt-1">Update current values, thresholds, trend, confidence, and notes</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keyMetrics.slice(0, 15).map((metric) => (
                  <div key={metric.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-200">{metric.name}</span>
                        <Badge variant="neutral" className="text-xs">{metric.category}</Badge>
                      </div>
                      <select
                        defaultValue={metric.trend}
                        className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-300"
                      >
                        <option value="improving">↑ Improving</option>
                        <option value="stable">→ Stable</option>
                        <option value="worsening">↓ Worsening</option>
                        <option value="mixed">↔ Mixed</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Current Value</label>
                        <input
                          type="text"
                          defaultValue={metric.currentValue}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-white focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Bullish Threshold</label>
                        <input
                          type="text"
                          defaultValue={metric.bullishThreshold}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-white focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Bearish Threshold</label>
                        <input
                          type="text"
                          defaultValue={metric.bearishThreshold}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-white focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Confidence</label>
                        <select
                          defaultValue={metric.confidence}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white"
                        >
                          <option value="high">High</option>
                          <option value="medium">Medium</option>
                          <option value="low">Low</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500">Notes</label>
                      <textarea
                        defaultValue={metric.notes}
                        rows={2}
                        className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white focus:border-blue-600 focus:outline-none resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Catalysts Tab */}
        {activeTab === 'catalysts' && (
          <Card>
            <CardHeader>
              <CardTitle>🚀 Catalyst Editor</CardTitle>
              <p className="text-sm text-slate-400 mt-1">Add or update catalysts</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {catalysts.map((catalyst) => (
                  <div key={catalyst.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Date</label>
                        <input type="date" defaultValue={catalyst.date} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Type</label>
                        <select defaultValue={catalyst.type} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white">
                          <option value="earnings">Earnings</option>
                          <option value="product">Product</option>
                          <option value="regulatory">Regulatory</option>
                          <option value="partnership">Partnership</option>
                          <option value="analyst">Analyst</option>
                          <option value="platform">Platform</option>
                          <option value="safety">Safety</option>
                          <option value="financial">Financial</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Impact</label>
                        <select defaultValue={catalyst.potentialImpact} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white">
                          <option value="High">High</option>
                          <option value="Medium">Medium</option>
                          <option value="Low">Low</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Direction</label>
                        <select defaultValue={catalyst.direction} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white">
                          <option value="Bullish">Bullish</option>
                          <option value="Bearish">Bearish</option>
                          <option value="Mixed">Mixed</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500">Description</label>
                      <input type="text" defaultValue={catalyst.description} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-white" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500">Notes</label>
                      <textarea defaultValue={catalyst.notes} rows={2} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white resize-none" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Risks Tab */}
        {activeTab === 'risks' && (
          <Card>
            <CardHeader>
              <CardTitle>🚨 Risk Editor</CardTitle>
              <p className="text-sm text-slate-400 mt-1">Update risk severity, trend, and evidence</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {risks.map((risk) => (
                  <div key={risk.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-200">{risk.category}</span>
                      <div className="flex gap-2">
                        <select defaultValue={risk.severity} className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white">
                          {[1, 2, 3, 4, 5].map(s => <option key={s} value={s}>{s} - {s === 1 ? 'Very Low' : s === 2 ? 'Low' : s === 3 ? 'Medium' : s === 4 ? 'High' : 'Very High'}</option>)}
                        </select>
                        <select defaultValue={risk.trend} className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white">
                          <option value="improving">↑ Improving</option>
                          <option value="stable">→ Stable</option>
                          <option value="worsening">↓ Worsening</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Evidence</label>
                        <textarea defaultValue={risk.evidence} rows={2} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white resize-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">Mitigants</label>
                        <textarea defaultValue={risk.mitigants} rows={2} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white resize-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500">What Would Change My Mind</label>
                        <textarea defaultValue={risk.whatWouldChangeMind} rows={2} className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-white resize-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <Card>
            <CardHeader>
              <CardTitle>📝 Earnings Call Notes Editor</CardTitle>
              <p className="text-sm text-slate-400 mt-1">Add or update notes from earnings calls</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 font-medium mb-2 block">Quarter Identifier (e.g. q1-2026)</label>
                  <input type="text" placeholder="e.g. q1-2026" className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white mb-3 focus:border-blue-600 focus:outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-medium mb-2 block">Call Notes</label>
                  <textarea
                    rows={10}
                    placeholder="Key takeaways, management commentary quality, forward guidance, safety updates, ad commerce commentary..."
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white resize-none focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors">
                    Save Note
                  </button>
                </div>

                <div className="border-t border-slate-800 pt-4 mt-6">
                  <h4 className="text-sm font-medium text-slate-300 mb-3">Existing Notes</h4>
                  <div className="space-y-3">
                    {Object.entries(earningsCallNotes).map(([quarter, note]) => (
                      <div key={quarter} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                        <div className="text-xs font-mono text-slate-500 mb-2">{quarter.toUpperCase()}</div>
                        <p className="text-sm text-slate-300 leading-relaxed">{note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

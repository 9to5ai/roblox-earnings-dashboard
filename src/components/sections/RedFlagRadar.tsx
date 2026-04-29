'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { risks } from '@/data/mockData';
import { getSeverityColor, getSeverityBgColor, getTrendColor, getTrendIcon } from '@/lib/utils';

export function RedFlagRadar() {
  const sorted = [...risks].sort((a, b) => b.severity - a.severity);

  return (
    <Card>
      <CardHeader>
        <CardTitle>🚨 Red Flag Radar</CardTitle>
        <p className="text-sm text-slate-400 mt-1">Risk severity × trend — higher severity = more urgent</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sorted.map((risk) => (
            <div key={risk.id} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold text-slate-200`}>{risk.category}</span>
                  <span className={`text-xs ${getTrendColor(risk.trend)}`}>{getTrendIcon(risk.trend)} {risk.trend}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${getSeverityBgColor(risk.severity)} ${getSeverityColor(risk.severity)}`}>
                    Severity {risk.severity}/5
                  </span>
                  <Progress value={risk.severity * 20} className="w-16 h-1.5" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                <div className="rounded bg-slate-800/60 p-1.5">
                  <div className="text-[10px] text-slate-500 mb-0.5 font-medium">Evidence</div>
                  <div className="text-slate-300">{risk.evidence}</div>
                </div>
                <div className="rounded bg-slate-800/60 p-1.5">
                  <div className="text-[10px] text-slate-500 mb-0.5 font-medium">Mitigants</div>
                  <div className="text-slate-300">{risk.mitigants}</div>
                </div>
                <div className="rounded bg-amber-500/10 p-1.5 border border-amber-500/20">
                  <div className="text-[10px] text-amber-500 mb-0.5 font-medium">What Would Change My Mind</div>
                  <div className="text-amber-300">{risk.whatWouldChangeMind}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

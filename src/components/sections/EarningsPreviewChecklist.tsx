'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ChecklistItem {
  id: string;
  label: string;
  type: 'must' | 'bullish' | 'redflag';
}

const MUST_HAVE: ChecklistItem[] = [
  { id: 'm1', label: 'Bookings beat or at least meet consensus', type: 'must' },
  { id: 'm2', label: 'Management reaffirms or raises bookings guidance', type: 'must' },
  { id: 'm3', label: 'DAUs continue growing strongly (>20% YoY)', type: 'must' },
  { id: 'm4', label: 'Hours engaged continue growing strongly (>18% YoY)', type: 'must' },
  { id: 'm5', label: 'ABPDAU or payer monetisation does not deteriorate further', type: 'must' },
  { id: 'm6', label: 'Operating cash flow and FCF remain strong', type: 'must' },
  { id: 'm7', label: 'Management shows expense discipline', type: 'must' },
  { id: 'm8', label: 'Trust & safety / regulatory issues are addressed clearly', type: 'must' },
];

const BULLISH_ITEMS: ChecklistItem[] = [
  { id: 'b1', label: 'Bookings materially above consensus (>3% beat)', type: 'bullish' },
  { id: 'b2', label: '13+ user growth accelerating', type: 'bullish' },
  { id: 'b3', label: 'Hours per DAU improving', type: 'bullish' },
  { id: 'b4', label: 'Monetisation improving without harming engagement', type: 'bullish' },
  { id: 'b5', label: 'Advertising / commerce traction stronger than expected', type: 'bullish' },
  { id: 'b6', label: 'AI tools demonstrably improving creator productivity', type: 'bullish' },
  { id: 'b7', label: 'Adjusted EBITDA or FCF better than expected', type: 'bullish' },
  { id: 'b8', label: 'Guidance raised', type: 'bullish' },
  { id: 'b9', label: 'International growth accelerating', type: 'bullish' },
  { id: 'b10', label: 'Evidence older users becoming a durable growth engine', type: 'bullish' },
];

const RED_FLAGS: ChecklistItem[] = [
  { id: 'r1', label: 'Bookings miss consensus', type: 'redflag' },
  { id: 'r2', label: 'Weak forward bookings guidance', type: 'redflag' },
  { id: 'r3', label: 'DAU growth slows sharply (<15% YoY)', type: 'redflag' },
  { id: 'r4', label: 'Hours engaged disappoint', type: 'redflag' },
  { id: 'r5', label: 'ABPDAU declines meaningfully', type: 'redflag' },
  { id: 'r6', label: 'Payer growth weakens', type: 'redflag' },
  { id: 'r7', label: 'FCF deteriorates', type: 'redflag' },
  { id: 'r8', label: 'Infrastructure / safety / DevEx costs rise faster than revenue', type: 'redflag' },
  { id: 'r9', label: 'Management avoids safety or regulatory questions', type: 'redflag' },
  { id: 'r10', label: 'SBC remains too high as % of revenue', type: 'redflag' },
  { id: 'r11', label: 'Growth engagement-driven but not monetisation-driven', type: 'redflag' },
  { id: 'r12', label: 'Advertising or commerce strategy remains vague', type: 'redflag' },
];

function ChecklistSection({ items, title, colorClass, borderClass }: { items: ChecklistItem[]; title: string; colorClass: string; borderClass: string }) {
  return (
    <div className="space-y-2">
      <h4 className={`text-sm font-semibold ${colorClass} uppercase tracking-wide`}>{title}</h4>
      <div className="space-y-1.5">
        {items.map((item) => (
          <div key={item.id} className={`flex items-start gap-2 rounded border ${borderClass} p-2 text-xs`}>
            <div className={`mt-0.5 h-3.5 w-3.5 rounded-sm border-2 ${borderClass.replace('border-', 'border-').replace('/20', '/40')} flex-shrink-0`} />
            <span className="text-slate-300">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EarningsPreviewChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>📋 What I Need to Hear on the Call</CardTitle>
        <p className="text-sm text-slate-400 mt-1">Post-earnings, update this checklist against actual results</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ChecklistSection
            items={MUST_HAVE}
            title="🔥 Must-Have"
            colorClass="text-amber-400"
            borderClass="border-amber-500/30 bg-amber-500/5"
          />
          <ChecklistSection
            items={BULLISH_ITEMS}
            title="🐂 Bullish Surprises"
            colorClass="text-emerald-400"
            borderClass="border-emerald-500/30 bg-emerald-500/5"
          />
          <ChecklistSection
            items={RED_FLAGS}
            title="🚩 Red Flags"
            colorClass="text-red-400"
            borderClass="border-red-500/30 bg-red-500/5"
          />
        </div>
      </CardContent>
    </Card>
  );
}

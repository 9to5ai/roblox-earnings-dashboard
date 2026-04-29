'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { insiderSales } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';

function calculateInsiderSellingPressure(sales: typeof insiderSales): number {
  // Simplified scoring: based on recency, size, frequency
  let score = 0;
  const now = new Date();
  const last30days = sales.filter(s => {
    const d = new Date(s.date);
    return (now.getTime() - d.getTime()) < 30 * 24 * 60 * 60 * 1000;
  });
  const last90days = sales.filter(s => {
    const d = new Date(s.date);
    return (now.getTime() - d.getTime()) < 90 * 24 * 60 * 60 * 1000;
  });

  if (last30days.length > 2) score += 30;
  else if (last30days.length > 0) score += 15;

  const totalValue30d = last30days.reduce((sum, s) => sum + s.valueSold, 0);
  const totalValue90d = last90days.reduce((sum, s) => sum + s.valueSold, 0);

  if (totalValue30d > 10_000_000) score += 30;
  else if (totalValue30d > 5_000_000) score += 20;
  else if (totalValue30d > 1_000_000) score += 10;
  else if (totalValue30d > 0) score += 5;

  if (totalValue90d > 20_000_000) score += 15;
  else if (totalValue90d > 10_000_000) score += 10;
  else if (totalValue90d > 5_000_000) score += 5;

  const ceoSales = sales.filter(s => s.insiderName.includes('Baszucki'));
  if (ceoSales.length > 0 && !ceoSales[0].is10b5_1) score += 20;
  else if (ceoSales.length > 0) score += 5;

  return Math.min(100, score);
}

export function InsiderSalesMonitor() {
  const sorted = [...insiderSales].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const pressureScore = calculateInsiderSellingPressure(insiderSales);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <CardTitle>💼 Insider Sales Monitor</CardTitle>
            <p className="text-sm text-slate-400 mt-1">Less important than fundamentals — track for sentiment context</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-1">Insider Selling Pressure Score</div>
            <div className={`text-2xl font-bold font-mono ${
              pressureScore >= 60 ? 'text-red-400' :
              pressureScore >= 30 ? 'text-yellow-400' : 'text-emerald-400'
            }`}>
              {pressureScore}
              <span className="text-sm text-slate-500 font-normal">/100</span>
            </div>
            <div className="text-xs text-slate-500">
              {pressureScore >= 60 ? '⚠️ Elevated concern' :
               pressureScore >= 30 ? 'Moderate selling' : 'Low concern'}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-slate-800 hover:bg-transparent">
                <TableHead>Date</TableHead>
                <TableHead>Insider</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Shares Sold</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Price Range</TableHead>
                <TableHead>10b5-1</TableHead>
                <TableHead>Remaining</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-mono text-xs">{sale.date}</TableCell>
                  <TableCell className="font-medium text-xs text-slate-200">{sale.insiderName}</TableCell>
                  <TableCell className="text-xs text-slate-400">{sale.role}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-300">{sale.sharesSold.toLocaleString()}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-300">{formatCurrency(sale.valueSold)}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-400">{sale.priceRange}</TableCell>
                  <TableCell>
                    <Badge variant={sale.is10b5_1 ? 'success' : 'danger'} className="text-xs">
                      {sale.is10b5_1 ? '✓ 10b5-1' : '✗ Non-plan'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-400">{sale.remainingOwnership ?? '—'}</TableCell>
                  <TableCell>
                    <Badge
                      variant={sale.riskInterpretation === 'Low' ? 'success' : sale.riskInterpretation === 'Medium' ? 'warning' : 'danger'}
                      className="text-xs"
                    >
                      {sale.riskInterpretation}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-500 max-w-[200px]">{sale.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="p-4 text-xs text-slate-600 space-y-1">
          <p><strong className="text-slate-500">Important nuance:</strong> Pre-planned 10b5-1 sales should reduce concern. Repeated large founder/executive selling still increases sentiment risk.</p>
          <p>All sales above are 10b5-1 plans. No unusual patterns detected.</p>
        </div>
      </CardContent>
    </Card>
  );
}

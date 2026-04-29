import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, decimals = 2): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(decimals)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(decimals)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(decimals)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(decimals)}K`;
  return `$${value.toFixed(decimals)}`;
}

export function formatNumber(value: number, decimals = 2): string {
  if (value >= 1e9) return `${(value / 1e9).toFixed(decimals)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(decimals)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(decimals)}K`;
  return value.toFixed(decimals);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getScoreBand(score: number): string {
  if (score >= 80) return 'Strong setup';
  if (score >= 65) return 'Constructive but needs confirmation';
  if (score >= 50) return 'Neutral / mixed';
  if (score >= 35) return 'Caution';
  return 'High risk';
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 65) return 'text-green-400';
  if (score >= 50) return 'text-yellow-400';
  if (score >= 35) return 'text-orange-400';
  return 'text-red-400';
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-emerald-500/20 border-emerald-500/30';
  if (score >= 65) return 'bg-green-500/20 border-green-500/30';
  if (score >= 50) return 'bg-yellow-500/20 border-yellow-500/30';
  if (score >= 35) return 'bg-orange-500/20 border-orange-500/30';
  return 'bg-red-500/20 border-red-500/30';
}

export function getTrendColor(trend: 'improving' | 'stable' | 'worsening' | 'mixed'): string {
  switch (trend) {
    case 'improving': return 'text-emerald-400';
    case 'stable': return 'text-slate-400';
    case 'worsening': return 'text-red-400';
    case 'mixed': return 'text-yellow-400';
  }
}

export function getTrendIcon(trend: 'improving' | 'stable' | 'worsening' | 'mixed'): string {
  switch (trend) {
    case 'improving': return '↑';
    case 'stable': return '→';
    case 'worsening': return '↓';
    case 'mixed': return '↔';
  }
}

export function getDirectionColor(direction: 'Bullish' | 'Bearish' | 'Mixed'): string {
  switch (direction) {
    case 'Bullish': return 'text-emerald-400';
    case 'Bearish': return 'text-red-400';
    case 'Mixed': return 'text-yellow-400';
  }
}

export function getSeverityColor(severity: number): string {
  if (severity <= 1) return 'text-emerald-400';
  if (severity <= 2) return 'text-green-400';
  if (severity <= 3) return 'text-yellow-400';
  if (severity <= 4) return 'text-orange-400';
  return 'text-red-400';
}

export function getSeverityBgColor(severity: number): string {
  if (severity <= 1) return 'bg-emerald-500/20';
  if (severity <= 2) return 'bg-green-500/20';
  if (severity <= 3) return 'bg-yellow-500/20';
  if (severity <= 4) return 'bg-orange-500/20';
  return 'bg-red-500/20';
}

export function getStatusColor(status: 'Bullish' | 'Neutral' | 'Bearish' | 'Watch closely'): string {
  switch (status) {
    case 'Bullish': return 'text-emerald-400 border-emerald-500/30';
    case 'Neutral': return 'text-slate-400 border-slate-500/30';
    case 'Bearish': return 'text-red-400 border-red-500/30';
    case 'Watch closely': return 'text-yellow-400 border-yellow-500/30';
  }
}

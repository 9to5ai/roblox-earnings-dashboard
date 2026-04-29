import * as React from "react";
import { cn } from "@/lib/utils";

function getProgressColor(value: number): string {
  if (value >= 80) return "bg-emerald-500";
  if (value >= 65) return "bg-green-500";
  if (value >= 50) return "bg-yellow-500";
  if (value >= 35) return "bg-orange-500";
  return "bg-red-500";
}

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(({ className, value, ...props }, ref) => (
  <div ref={ref} className={cn("relative h-2 w-full overflow-hidden rounded-full bg-slate-800", className)} {...props}>
    <div
      className={cn("h-full transition-all duration-500", getProgressColor(value))}
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
));
Progress.displayName = "Progress";

export { Progress };

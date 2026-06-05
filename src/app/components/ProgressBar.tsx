import { Check } from "lucide-react";
import { cn } from "../lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, className, showLabel = true }: ProgressBarProps) {
  const getColor = () => {
    if (value >= 100) return "bg-[#22c55e]";
    if (value >= 75) return "bg-[#86efac]";
    if (value >= 50) return "bg-[#fbbf24]";
    if (value >= 25) return "bg-[#ff6b35]";
    return "bg-[#ff6b35]";
  };

  const isComplete = value >= 100;

  return (
    <div className={cn("space-y-2", className)}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium flex items-center gap-1">
            {value}%
            {isComplete && <Check className="w-4 h-4 text-[#22c55e]" />}
          </span>
        </div>
      )}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn("h-full transition-all duration-500", getColor())}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}

export function getProgressColor(value: number): string {
  if (value >= 100) return "#22c55e";
  if (value >= 75) return "#86efac";
  if (value >= 50) return "#fbbf24";
  return "#ff6b35";
}

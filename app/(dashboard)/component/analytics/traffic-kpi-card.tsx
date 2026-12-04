import type { ReactNode } from 'react';

interface TrafficKpiCardProps {
  label: string;
  value: string;
  hint?: string;
  icon: ReactNode;
}

export default function TrafficKpiCard({
  label,
  value,
  hint,
  icon,
}: TrafficKpiCardProps) {
  return (
    <div className="flex min-h-32 flex-col justify-between rounded-2xl border border-border/80 bg-[var(--dashboard-surface)] p-5 shadow-[0_16px_40px_-36px_rgba(31,41,55,0.6)]">
      <div className="flex items-center justify-between">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums tracking-[-0.05em] text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

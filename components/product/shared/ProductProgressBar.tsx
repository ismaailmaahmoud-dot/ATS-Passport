type ProductProgressBarTone = "rose" | "emerald" | "amber";

type ProductProgressBarProps = {
  value: number;
  tone?: ProductProgressBarTone;
  className?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const toneClasses: Record<ProductProgressBarTone, string> = {
  rose: "bg-[#ff5f72]",
  emerald: "bg-emerald-600 [html[data-theme='dark']_&]:bg-emerald-400",
  amber: "bg-amber-500",
};

export function ProductProgressBar({
  value,
  tone = "emerald",
  className,
}: ProductProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div
      className={cn(
        "h-1.5 overflow-hidden rounded-full bg-slate-200/70 [html[data-theme='dark']_&]:bg-white/10",
        className,
      )}
    >
      <div
        className={cn("h-full rounded-full transition-all", toneClasses[tone])}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

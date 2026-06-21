type ProductScoreBarTone = "rose" | "emerald" | "amber";

type ProductScoreBarProps = {
  value: number;
  tone?: ProductScoreBarTone;
  className?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const toneClasses: Record<ProductScoreBarTone, string> = {
  rose: "bg-[#ff5f72]",
  emerald: "bg-emerald-600 [html[data-theme='dark']_&]:bg-emerald-400",
  amber: "bg-amber-500",
};

export function ProductScoreBar({
  value,
  tone = "rose",
  className,
}: ProductScoreBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div
      className={cn(
        "h-1.5 overflow-hidden rounded-full bg-slate-200/70 [html[data-theme='dark']_&]:bg-white/10",
        className,
      )}
    >
      <div
        className={cn("h-full rounded-full", toneClasses[tone])}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

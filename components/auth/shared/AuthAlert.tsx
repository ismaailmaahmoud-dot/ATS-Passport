type AuthAlertProps = {
  type?: "info" | "error" | "success";
  children: React.ReactNode;
};

const alertClasses = {
  info: "border-[#ff7b86]/15 bg-[var(--auth-accent-soft)] text-[color:var(--auth-muted)]",
  error: "border-red-400/25 bg-red-500/10 text-red-300",
  success: "border-emerald-400/25 bg-emerald-500/10 text-emerald-400",
};

export function AuthAlert({ type = "info", children }: AuthAlertProps) {
  return (
    <div className={`rounded-2xl border px-4 py-3 ${alertClasses[type]}`}>
      <p className="text-center text-[12px] leading-5">{children}</p>
    </div>
  );
}

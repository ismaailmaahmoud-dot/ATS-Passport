import { AuthShell } from "@/components/auth/shared/AuthShell";
import { AuthForgotBrandPanel } from "@/components/auth/forgot-password/AuthForgotBrandPanel";
import { AuthForgotPasswordCard } from "@/components/auth/forgot-password/AuthForgotPasswordCard";

export default function ForgotPasswordPage() {
  return (
    <AuthShell preview={<AuthForgotBrandPanel />}>
      <AuthForgotPasswordCard />
    </AuthShell>
  );
}

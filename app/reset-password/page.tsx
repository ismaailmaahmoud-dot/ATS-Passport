import { AuthResetPasswordBrandPanel } from "@/components/auth/reset-password/AuthResetPasswordBrandPanel";
import { AuthResetPasswordCard } from "@/components/auth/reset-password/AuthResetPasswordCard";
import { AuthShell } from "@/components/auth/shared/AuthShell";

export default function ResetPasswordPage() {
  return (
    <AuthShell preview={<AuthResetPasswordBrandPanel />}>
      <AuthResetPasswordCard />
    </AuthShell>
  );
}

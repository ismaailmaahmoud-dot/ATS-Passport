import { AuthShell } from "@/components/auth/shared/AuthShell";
import { AuthLoginBrandPanel } from "@/components/auth/login/AuthLoginBrandPanel";
import { AuthRegisterCard } from "@/components/auth/register/AuthRegisterCard";

export default function RegisterPage() {
  return (
    <AuthShell preview={<AuthLoginBrandPanel />}>
      <AuthRegisterCard />
    </AuthShell>
  );
}

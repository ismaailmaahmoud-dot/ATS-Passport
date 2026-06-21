import { AuthShell } from "@/components/auth/shared/AuthShell";
import { AuthLoginCard } from "@/components/auth/login/AuthLoginCard";
import { AuthLoginBrandPanel } from "@/components/auth/login/AuthLoginBrandPanel";

export default function LoginPage() {
  return (
    <AuthShell preview={<AuthLoginBrandPanel />}>
      <AuthLoginCard />
    </AuthShell>
  );
}

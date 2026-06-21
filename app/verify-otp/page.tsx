import { AuthShell } from "@/components/auth/shared/AuthShell";
import { AuthOtpBrandPanel } from "@/components/auth/verify-otp/AuthOtpBrandPanel";
import { AuthOtpCard } from "@/components/auth/verify-otp/AuthOtpCard";

export default function VerifyOtpPage() {
  return (
    <AuthShell preview={<AuthOtpBrandPanel />}>
      <AuthOtpCard />
    </AuthShell>
  );
}

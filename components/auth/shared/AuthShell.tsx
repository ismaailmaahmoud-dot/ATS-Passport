import type { ReactNode } from "react";
import { AuthMobileBrand } from "@/components/auth/shared/AuthMobileBrand";
import { AuthQuickControls } from "@/components/auth/shared/AuthQuickControls";

type AuthShellProps = {
  preview: ReactNode;
  children: ReactNode;
};

export function AuthShell({ preview, children }: AuthShellProps) {
  return (
    <main className="auth-bg relative min-h-[100svh] overflow-x-hidden text-[color:var(--auth-text)]">
      <div className="auth-background-image pointer-events-none fixed inset-0 z-0" />
      <div className="auth-overlay pointer-events-none fixed inset-0 z-0" />

      <section className="relative z-10 flex min-h-[100svh] items-center justify-center px-4 py-8 sm:px-6 lg:px-0 lg:py-0">
        <div className="w-full origin-center lg:h-[111.111svh] lg:w-[111.111vw] lg:scale-[0.9]">
          <div className="grid min-h-[100svh] grid-cols-1 lg:min-h-full lg:grid-cols-[1.02fr_0.98fr]">
            <div className="hidden lg:block">{preview}</div>

            <div className="relative flex min-h-[100svh] items-center justify-center px-0 py-8 sm:px-4 sm:py-10 lg:min-h-full lg:px-8 lg:py-5">
              <div className="w-full max-w-[500px]">
                <div className="mb-6 flex justify-end">
                  <AuthQuickControls />
                </div>

                <AuthMobileBrand />

                <div>{children}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { AdminShell } from "@/components/layout/AdminShell";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { BigWinToastHost } from "@/components/ui/BigWinToastHost";
import {
  NavTransitionProvider,
  PageOpening,
  useNavTransition,
} from "@/components/layout/NavTransition";
import { useAdminRealtime } from "@/hooks/useAdminRealtime";

function OpsRealtimeBridge({ children }: { children: React.ReactNode }) {
  const { bigWinToasts, dismissBigWin } = useAdminRealtime();
  return (
    <>
      {children}
      <BigWinToastHost toasts={bigWinToasts} onDismiss={dismissBigWin} />
    </>
  );
}

function OpsMain({ children }: { children: React.ReactNode }) {
  const { isNavigating } = useNavTransition();
  return (
    <main className="flex-1 px-5 py-5 md:px-7 md:py-6">
      {isNavigating ? <PageOpening /> : children}
    </main>
  );
}

export default function OpsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <OpsRealtimeBridge>
        <NavTransitionProvider>
          <AdminShell>
            <DashboardHeader />
            <OpsMain>{children}</OpsMain>
          </AdminShell>
        </NavTransitionProvider>
      </OpsRealtimeBridge>
    </AuthGuard>
  );
}

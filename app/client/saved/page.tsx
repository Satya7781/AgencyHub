'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientSavedPage } from '@/components/requests-pages';
export default function Page() {
  return (
    <DashboardShell role="client" currentPath="/client/saved">
      <ClientSavedPage />
    </DashboardShell>
  );
}

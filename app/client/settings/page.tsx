'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientSettingsPage } from '@/components/settings-pages';
export default function Page() {
  return (
    <DashboardShell role="client" currentPath="/client/settings">
      <ClientSettingsPage />
    </DashboardShell>
  );
}

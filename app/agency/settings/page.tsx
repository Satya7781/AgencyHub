'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AgencySettingsPage } from '@/components/settings-pages';
export default function Page() {
  return (
    <DashboardShell role="agency" currentPath="/agency/settings">
      <AgencySettingsPage />
    </DashboardShell>
  );
}

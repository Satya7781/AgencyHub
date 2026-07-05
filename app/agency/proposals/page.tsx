'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AgencyProposalsPage } from '@/components/requests-pages';
export default function Page() {
  return (
    <DashboardShell role="agency" currentPath="/agency/proposals">
      <AgencyProposalsPage />
    </DashboardShell>
  );
}

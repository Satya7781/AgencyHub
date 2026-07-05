'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AgencyOrdersPage } from '@/components/orders-pages';
export default function Page() {
  return (
    <DashboardShell role="agency" currentPath="/agency/orders">
      <AgencyOrdersPage />
    </DashboardShell>
  );
}

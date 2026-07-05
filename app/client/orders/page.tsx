'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientOrdersPage } from '@/components/orders-pages';
export default function Page() {
  return (
    <DashboardShell role="client" currentPath="/client/orders">
      <ClientOrdersPage />
    </DashboardShell>
  );
}

'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AdminOrdersPage } from '@/components/admin-extra-pages';
export default function Page() {
  return (
    <DashboardShell role="admin" currentPath="/admin/orders">
      <AdminOrdersPage />
    </DashboardShell>
  );
}

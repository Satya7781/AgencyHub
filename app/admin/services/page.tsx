'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AdminServicesPage } from '@/components/admin-extra-pages';
export default function Page() {
  return (
    <DashboardShell role="admin" currentPath="/admin/services">
      <AdminServicesPage />
    </DashboardShell>
  );
}

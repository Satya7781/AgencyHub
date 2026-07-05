'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AdminEmailTemplatesPage } from '@/components/admin-extra-pages';
export default function Page() {
  return (
    <DashboardShell role="admin" currentPath="/admin/email-templates">
      <AdminEmailTemplatesPage />
    </DashboardShell>
  );
}

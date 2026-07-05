'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AdminCategoriesPage } from '@/components/admin-extra-pages';
export default function Page() {
  return (
    <DashboardShell role="admin" currentPath="/admin/categories">
      <AdminCategoriesPage />
    </DashboardShell>
  );
}

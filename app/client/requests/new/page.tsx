'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientNewRequestPage } from '@/components/requests-pages';
export default function Page() {
  return (
    <DashboardShell role="client" currentPath="/client/requests">
      <ClientNewRequestPage />
    </DashboardShell>
  );
}

'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientReviewsPage } from '@/components/requests-pages';
export default function Page() {
  return (
    <DashboardShell role="client" currentPath="/client/reviews">
      <ClientReviewsPage />
    </DashboardShell>
  );
}

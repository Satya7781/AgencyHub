'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AgencyReviewsPage } from '@/components/requests-pages';
export default function Page() {
  return (
    <DashboardShell role="agency" currentPath="/agency/reviews">
      <AgencyReviewsPage />
    </DashboardShell>
  );
}

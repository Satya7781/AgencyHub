'use client';
import DashboardShell from '@/components/dashboard-shell';
import { AgencyOrderDetailPage } from '@/components/orders-pages';
import { use } from 'react';

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <DashboardShell role="agency" currentPath="/agency/orders">
      <AgencyOrderDetailPage orderId={id} />
    </DashboardShell>
  );
}

'use client';
import DashboardShell from '@/components/dashboard-shell';
import { ClientOrderDetailPage } from '@/components/orders-pages';
import { use } from 'react';

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <DashboardShell role="client" currentPath="/client/orders">
      <ClientOrderDetailPage orderId={id} />
    </DashboardShell>
  );
}

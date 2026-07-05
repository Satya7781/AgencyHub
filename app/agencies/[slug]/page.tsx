import { RoutePage } from '@/components/route-page';

export default async function AgencyProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <RoutePage path="/agencies/:slug" slug={[resolvedParams.slug]} />;
}

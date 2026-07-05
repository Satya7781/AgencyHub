import { RoutePage } from '@/components/route-page';

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <RoutePage path="/services/:slug" slug={[resolvedParams.slug]} />;
}

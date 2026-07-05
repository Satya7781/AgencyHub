import { RoutePage } from '@/components/route-page';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <RoutePage path="/blog/:slug" slug={[resolvedParams.slug]} />;
}

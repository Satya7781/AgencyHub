import { PageRenderer } from '@/components/page-renderer';
import { getRouteDefinition } from '@/lib/routes';

export function RoutePage({ path, slug = [] }: { path: string; slug?: string[] }) {
  return <PageRenderer route={getRouteDefinition(path)} slug={slug} />;
}

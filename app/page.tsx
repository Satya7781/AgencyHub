import { PageRenderer } from '@/components/page-renderer';
import { matchRoute } from '@/lib/routes';

export default function HomePage() {
  const route = matchRoute([]);

  if (!route) {
    return null;
  }

  return <PageRenderer route={route} slug={[]} />;
}

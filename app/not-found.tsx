import Link from 'next/link';
import { Container, Card, ActionLink } from '@/components/ui';

export default function NotFound() {
  return (
    <Container className="py-24">
      <Card className="mx-auto max-w-2xl p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">The requested route does not exist in the frontend scaffold.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ActionLink href="/">Go home</ActionLink>
          <ActionLink href="/directory" variant="secondary">
            Browse agencies
          </ActionLink>
        </div>
      </Card>
    </Container>
  );
}

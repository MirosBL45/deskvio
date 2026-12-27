import { APP_NAME } from '@deskvio/shared';
import { createFileRoute } from '@tanstack/react-router';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { HealthStatus } from '@/features/health/HealthStatus';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="flex w-full max-w-sm flex-col items-start gap-4 rounded-lg border bg-surface p-6">
        <h1 className="text-page-title">{APP_NAME}</h1>
        <HealthStatus />
        <LanguageSwitcher />
      </div>
    </main>
  );
}

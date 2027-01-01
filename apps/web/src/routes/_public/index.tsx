import { APP_NAME } from '@deskvio/shared';
import { createFileRoute } from '@tanstack/react-router';
import { HealthStatus } from '@/features/health/HealthStatus';

export const Route = createFileRoute('/_public/')({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="flex w-full max-w-sm flex-col items-start gap-4 rounded-lg border bg-surface p-6">
        <h1 className="text-page-title">{APP_NAME}</h1>
        <HealthStatus />
      </div>
    </div>
  );
}

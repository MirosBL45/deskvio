import { Outlet } from '@tanstack/react-router';
import { PublicFooter } from '@/components/layout/public/PublicFooter';
import { PublicHeader } from '@/components/layout/public/PublicHeader';

/** Layout of the landing page */
export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col text-body-lg">
      <PublicHeader />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

import { Outlet } from '@tanstack/react-router';
import { AuthHeader } from '@/components/layout/auth/AuthHeader';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';

/** Email verification, password recovery and invites: one centered card */
export function AuthCardLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <AuthHeader className="h-16 border-b px-4 md:px-10">
        <LanguageSwitcher />
      </AuthHeader>
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-100 rounded-lg border bg-surface p-6 md:p-7">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

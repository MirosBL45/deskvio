import type { ReactNode } from 'react';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { PortalContainer } from '@/components/layout/portal/PortalContainer';
import { PortalFooter } from '@/components/layout/portal/PortalFooter';
import { PortalHeader } from '@/components/layout/portal/PortalHeader';
import { TASKMINT } from '@/features/session/placeholder-session';

/** Opened from an email without logging in, so there is no navigation. The token names the organization (06-03) */
export function RateLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col text-body-lg">
      <PortalHeader organization={TASKMINT}>
        <div className="ml-auto shrink-0">
          <LanguageSwitcher />
        </div>
      </PortalHeader>
      <main className="flex-1 py-8 md:py-12">
        <PortalContainer width="narrow">{children}</PortalContainer>
      </main>
      <PortalFooter organizationName={TASKMINT.name} />
    </div>
  );
}

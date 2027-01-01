import type { LinkProps } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { OrgTile } from '@/components/layout/OrgTile';
import { MobileBackLink } from '@/components/layout/shell/MobileTopBar';
import { ShellPage } from '@/components/layout/shell/ShellPage';
import { STAFF_SESSION } from '@/features/session/placeholder-session';

interface IAppPageProps {
  title: string;
  /** Back link of the mobile top bar; top-level pages show the organization instead */
  back?: { label: string; link: LinkProps };
  mobileActions?: ReactNode;
  children?: ReactNode;
}

export function AppPage({ back, ...props }: IAppPageProps) {
  return (
    <ShellPage
      {...props}
      mobileStart={
        back ? (
          <MobileBackLink {...back} />
        ) : (
          <OrgTile organization={STAFF_SESSION.organization} size={28} className="mr-2" />
        )
      }
    />
  );
}

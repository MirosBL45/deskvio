import type { ReactNode } from 'react';
import { MobileTopBar } from '@/components/layout/shell/MobileTopBar';

interface IShellPageProps {
  title: string;
  /** Shorter title for the mobile top bar */
  mobileTitle?: string;
  mobileStart: ReactNode;
  mobileActions?: ReactNode;
  children?: ReactNode;
}

/** Page inside a shell: its own top bar on mobile, a heading in the content on desktop */
export function ShellPage({
  title,
  mobileTitle = title,
  mobileStart,
  mobileActions,
  children,
}: IShellPageProps) {
  return (
    <>
      <MobileTopBar title={mobileTitle} start={mobileStart} actions={mobileActions} />
      <div
        data-page-scroll
        className="min-h-0 flex-1 overflow-auto px-4 pt-3 pb-6 md:px-6 md:pt-5 md:pb-8"
      >
        <h1 className="hidden text-page-title md:block">{title}</h1>
        {children}
      </div>
    </>
  );
}

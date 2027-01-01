import { Outlet, useMatches } from '@tanstack/react-router';
import type { ReactNode } from 'react';

interface IShellFrameProps {
  /** Full-width strip above everything, e.g. "Platform admin" */
  banner?: ReactNode;
  sidebar: ReactNode;
  topBar: ReactNode;
  tabBar: ReactNode;
}

/** Frame of the workspace and the platform admin: only the page content scrolls */
export function ShellFrame({ banner, sidebar, topBar, tabBar }: IShellFrameProps) {
  const isTabBarHidden = useMatches({
    select: (matches) => matches.some((match) => match.staticData.hidesTabBar),
  });

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {banner}
      <div className="flex min-h-0 flex-1">
        {sidebar}
        <div className="flex min-w-0 flex-1 flex-col">
          {topBar}
          <main className="flex min-h-0 flex-1 flex-col">
            <Outlet />
          </main>
          {!isTabBarHidden && tabBar}
        </div>
      </div>
    </div>
  );
}

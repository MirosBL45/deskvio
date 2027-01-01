import { Link, type LinkProps } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowLeftIcon } from '@/components/ui/icons';

interface IMobileTopBarProps {
  title: string;
  /** Before the title: the organization tile or a back link */
  start: ReactNode;
  actions?: ReactNode;
}

/** The page renders it, because the title, the back link and the actions are its own */
export function MobileTopBar({ title, start, actions }: IMobileTopBarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-0.5 border-b bg-surface pr-1 pl-3 md:hidden">
      {start}
      <h1 className="min-w-0 flex-1 truncate text-sheet-title">{title}</h1>
      {actions}
    </header>
  );
}

interface IMobileIconLinkProps {
  label: string;
  link: LinkProps;
  icon: ReactNode;
  className?: string;
}

export function MobileIconLink({ label, link, icon, className }: IMobileIconLinkProps) {
  return (
    <Button asChild variant="ghost" size="icon" className={className}>
      <Link {...link} activeOptions={{ exact: true }} aria-label={label}>
        {icon}
      </Link>
    </Button>
  );
}

export function MobileBackLink({ label, link }: Omit<IMobileIconLinkProps, 'icon' | 'className'>) {
  return (
    <MobileIconLink
      label={label}
      link={link}
      icon={<ArrowLeftIcon className="size-5" />}
      className="-ml-2"
    />
  );
}

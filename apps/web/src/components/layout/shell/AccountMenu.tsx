import { Link, type LinkProps } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar } from '@/components/ui/Avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { ChevronUpIcon, LogOutIcon, UserIcon } from '@/components/ui/icons';

interface IAccountMenuProps {
  userName: string;
  /** Left out where the user has no account page, e.g. in the platform admin */
  settingsLink?: LinkProps;
}

interface IAccountMenuItemsProps extends IAccountMenuProps {
  side: 'top' | 'bottom';
  align: 'start' | 'end';
  trigger: ReactNode;
}

function AccountMenu({ settingsLink, side, align, trigger }: IAccountMenuItemsProps) {
  const { t } = useTranslation();

  return (
    <DropdownMenu>
      {trigger}
      <DropdownMenuContent side={side} align={align}>
        {settingsLink && (
          <DropdownMenuItem asChild icon={<UserIcon />}>
            <Link {...settingsLink}>{t('shell.accountSettings')}</Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild icon={<LogOutIcon />}>
          <Link to="/login">{t('shell.logOut')}</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Avatar on the right of the top bar */
export function TopBarAccountMenu(props: IAccountMenuProps) {
  const { t } = useTranslation();

  return (
    <AccountMenu
      {...props}
      side="bottom"
      align="end"
      trigger={
        <DropdownMenuTrigger
          aria-label={t('shell.accountMenu', { name: props.userName })}
          className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full"
        >
          <Avatar name={props.userName} presence="ONLINE" />
        </DropdownMenuTrigger>
      }
    />
  );
}

interface ISidebarAccountMenuProps extends IAccountMenuProps {
  /** Second line, e.g. the role */
  caption: string;
}

/** User at the bottom of the sidebar */
export function SidebarAccountMenu({ caption, ...props }: ISidebarAccountMenuProps) {
  const { t } = useTranslation();

  return (
    <AccountMenu
      {...props}
      side="top"
      align="start"
      trigger={
        <DropdownMenuTrigger
          aria-label={t('shell.accountMenu', { name: props.userName })}
          className="mt-auto flex w-full shrink-0 cursor-pointer items-center gap-2.5 border-t border-sidebar-border px-2 py-2.5 text-left hover:bg-sidebar-hover"
        >
          <Avatar name={props.userName} size={28} presence="ONLINE" on="dark" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium text-surface">{props.userName}</span>
            <span className="truncate text-label font-normal text-sidebar-muted">{caption}</span>
          </span>
          <ChevronUpIcon className="size-3.5" />
        </DropdownMenuTrigger>
      }
    />
  );
}

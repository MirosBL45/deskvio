import { useId, type ReactNode } from 'react';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { Input } from '@/components/ui/Input';
import { Kbd } from '@/components/ui/Kbd';
import { SearchIcon } from '@/components/ui/icons';

interface ITopBarProps {
  searchLabel: string;
  searchPlaceholder: string;
  /** Right side, after the language: notifications and the account menu */
  children: ReactNode;
}

/** Desktop only. The search is just the field: whether it gets wired up is in context/todo.md */
export function TopBar({ searchLabel, searchPlaceholder, children }: ITopBarProps) {
  const searchId = useId();

  return (
    <header className="hidden h-14 shrink-0 items-center gap-3 border-b bg-surface pr-5 pl-6 md:flex">
      <div role="search" className="max-w-130 min-w-0 flex-1">
        <label htmlFor={searchId} className="sr-only">
          {searchLabel}
        </label>
        <Input
          id={searchId}
          type="search"
          placeholder={searchPlaceholder}
          startIcon={<SearchIcon />}
          endAdornment={<Kbd>/</Kbd>}
          className="bg-background"
        />
      </div>
      <div className="ml-auto flex items-center gap-3">
        <LanguageSwitcher />
        {children}
      </div>
    </header>
  );
}

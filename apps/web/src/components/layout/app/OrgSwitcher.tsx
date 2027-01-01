import { useTranslation } from 'react-i18next';
import { OrgTile } from '@/components/layout/OrgTile';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { ChevronDownIcon } from '@/components/ui/icons';
import { PlanBadge } from '@/components/ui/PlanBadge';
import { ORGANIZATIONS, type IOrganization } from '@/features/session/placeholder-session';

interface IOrgSwitcherProps {
  organization: IOrganization;
}

/** Choosing an organization only closes the menu until 03-01 adds the switch */
export function OrgSwitcher({ organization }: IOrgSwitcherProps) {
  const { t } = useTranslation('app');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('organization.switch', { name: organization.name })}
        className="flex h-9 w-full shrink-0 cursor-pointer items-center gap-2 rounded-md border border-sidebar-border px-2 font-medium text-surface hover:bg-sidebar-hover"
      >
        <OrgTile organization={organization} />
        <span className="min-w-0 flex-1 truncate text-left">{organization.name}</span>
        <PlanBadge
          plan={organization.plan}
          className="h-4.5 bg-sidebar-active px-1.5 text-surface"
        />
        <ChevronDownIcon className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) min-w-55">
        <DropdownMenuRadioGroup value={organization.slug}>
          {ORGANIZATIONS.map((option) => (
            <DropdownMenuRadioItem key={option.slug} value={option.slug}>
              <OrgTile organization={option} />
              <span className="truncate">{option.name}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

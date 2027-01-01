import { useTranslation } from 'react-i18next';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { OrgTile } from '@/components/layout/OrgTile';
import { MORE_ROW_CLASSES } from '@/components/layout/shell/more-row-classes';
import { MoreLink, MoreSection, MoreSheet } from '@/components/layout/shell/MoreSheet';
import { Avatar } from '@/components/ui/Avatar';
import { CheckIcon } from '@/components/ui/icons';
import { SheetClose } from '@/components/ui/Sheet';
import { ORGANIZATIONS, type IOrganization } from '@/features/session/placeholder-session';

interface IAppMoreSheetProps {
  /** Navigation entries without a tab of their own */
  links: readonly INavLink[];
  organization: IOrganization;
  userName: string;
}

export function AppMoreSheet({ links, organization, userName }: IAppMoreSheetProps) {
  const { t } = useTranslation(['app', 'common']);

  return (
    <MoreSheet
      isActive={links.some((link) => link.isActive)}
      account={
        <MoreLink
          icon={<Avatar name={userName} size={28} />}
          link={{ to: '/app/settings/account' }}
        >
          {t('common:shell.accountSettings')}
        </MoreLink>
      }
    >
      <MoreSection>
        {links.map(({ id, label, icon: Icon, link, isActive }) => (
          <MoreLink key={id} icon={<Icon className="size-5" />} link={link} isActive={isActive}>
            {label}
          </MoreLink>
        ))}
      </MoreSection>
      <MoreSection title={t('organization.label')}>
        {ORGANIZATIONS.map((option) => {
          const isCurrent = option.slug === organization.slug;
          return (
            <SheetClose
              key={option.slug}
              aria-current={isCurrent ? 'true' : undefined}
              className={MORE_ROW_CLASSES}
            >
              <OrgTile organization={option} size={28} />
              <span className="min-w-0 flex-1 truncate">{option.name}</span>
              {isCurrent && <CheckIcon className="size-5 text-primary" />}
            </SheetClose>
          );
        })}
      </MoreSection>
    </MoreSheet>
  );
}

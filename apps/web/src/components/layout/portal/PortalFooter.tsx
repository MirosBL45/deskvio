import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalContainer, type PortalWidthType } from '@/components/layout/portal/PortalContainer';
import { Logo } from '@/components/ui/Logo';

interface IPortalFooterProps {
  organizationName: string;
  width?: PortalWidthType;
}

export function PortalFooter({ organizationName, width }: IPortalFooterProps) {
  const { t } = useTranslation('portal');

  return (
    <footer className="border-t text-small text-muted">
      <PortalContainer
        width={width}
        className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 py-2.5"
      >
        <span>
          {t('footer.copyright', {
            year: new Date().getFullYear(),
            organization: organizationName,
          })}
        </span>
        <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-md">
          {t('footer.poweredBy')}
          <Logo size="xs" />
        </Link>
      </PortalContainer>
    </footer>
  );
}

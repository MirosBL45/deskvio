import type { ReactNode } from 'react';
import { PortalContainer } from '@/components/layout/portal/PortalContainer';
import { usePortal } from '@/components/layout/portal/use-portal';

interface IPortalPageProps {
  title: string;
  children?: ReactNode;
}

export function PortalPage({ title, children }: IPortalPageProps) {
  const { customer } = usePortal();

  return (
    <PortalContainer width={customer ? 'default' : 'wide'} className="py-10 md:py-14">
      <h1 className="text-heading-lg">{title}</h1>
      {children}
    </PortalContainer>
  );
}

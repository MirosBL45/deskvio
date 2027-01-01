import { useParams } from '@tanstack/react-router';
import {
  ORGANIZATIONS,
  PORTAL_CUSTOMER,
  type IOrganization,
} from '@/features/session/placeholder-session';

interface IPortal {
  /** Undefined when no organization has this slug */
  organization: IOrganization | undefined;
  /** Null for a guest */
  customer: { readonly name: string } | null;
}

/** Organization and customer of the portal in the URL */
export function usePortal(): IPortal {
  const slug = useParams({ from: '/portal/$slug', select: (params) => params.slug });

  return {
    organization: ORGANIZATIONS.find((organization) => organization.slug === slug),
    customer: slug === PORTAL_CUSTOMER.organizationSlug ? PORTAL_CUSTOMER.user : null,
  };
}

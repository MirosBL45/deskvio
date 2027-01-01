import { createFileRoute } from '@tanstack/react-router';
import { AdminPage } from '@/components/layout/admin/AdminPage';
import { NotFound } from '@/components/layout/NotFound';
import { ORGANIZATIONS } from '@/features/session/placeholder-session';

export const Route = createFileRoute('/admin/orgs/$slug')({
  component: OrganizationPage,
});

function OrganizationPage() {
  const { slug } = Route.useParams();
  const organization = ORGANIZATIONS.find((option) => option.slug === slug);

  return organization ? <AdminPage title={organization.name} /> : <NotFound />;
}

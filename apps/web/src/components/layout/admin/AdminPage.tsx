import type { ReactNode } from 'react';
import { AdminTile } from '@/components/layout/admin/AdminTile';
import { ShellPage } from '@/components/layout/shell/ShellPage';

interface IAdminPageProps {
  title: string;
  mobileTitle?: string;
  children?: ReactNode;
}

export function AdminPage(props: IAdminPageProps) {
  return <ShellPage {...props} mobileStart={<AdminTile size={28} className="mr-2" />} />;
}

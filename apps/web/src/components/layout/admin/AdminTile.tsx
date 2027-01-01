import { ShieldIcon } from '@/components/ui/icons';
import { Tile } from '@/components/ui/Tile';
import { cn } from '@/lib/utils';

interface IAdminTileProps {
  size: 20 | 28;
  className?: string;
}

/** Stands where the workspace shows the organization */
export function AdminTile({ size, className }: IAdminTileProps) {
  return (
    <Tile size={size} className={cn('bg-violet', className)}>
      <ShieldIcon className={size === 20 ? 'size-3' : 'size-3.5'} />
    </Tile>
  );
}

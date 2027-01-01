import { Tile, type TileSizeType } from '@/components/ui/Tile';
import type { IOrganization, OrgTileColorType } from '@/features/session/placeholder-session';
import { cn } from '@/lib/utils';

const COLOR_CLASSES: Record<OrgTileColorType, string> = {
  teal: 'bg-tile-teal',
  amber: 'bg-warning-text',
  violet: 'bg-violet-text',
};

interface IOrgTileProps {
  organization: IOrganization;
  size?: TileSizeType;
  className?: string;
}

/** Stands in for the organization's logo */
export function OrgTile({ organization, size, className }: IOrgTileProps) {
  return (
    <Tile size={size} className={cn(COLOR_CLASSES[organization.tileColor], className)}>
      {organization.name.charAt(0)}
    </Tile>
  );
}

import { Button, type IButtonProps } from '@/components/ui/Button';
import { Tooltip } from '@/components/ui/Tooltip';

interface IIconButtonProps extends Omit<
  IButtonProps,
  'aria-label' | 'asChild' | 'isLoading' | 'loadingLabel' | 'size'
> {
  /** Accessible name, also shown as the tooltip */
  label: string;
  size?: 'sm' | 'md';
}

export function IconButton({ label, size = 'md', ...props }: IIconButtonProps) {
  return (
    <Tooltip content={label}>
      <Button size={size === 'sm' ? 'icon-sm' : 'icon'} aria-label={label} {...props} />
    </Tooltip>
  );
}

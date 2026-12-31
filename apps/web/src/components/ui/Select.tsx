import { Select as SelectPrimitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';
import { CONTROL_CLASSES } from '@/components/ui/control-classes';
import { CheckIcon, ChevronDownIcon } from '@/components/ui/icons';
import { PANEL_CLASSES, PANEL_ITEM_CLASSES } from '@/components/ui/panel-classes';
import { cn } from '@/lib/utils';

export interface ISelectOption<T extends string> {
  value: T;
  label: ReactNode;
  isDisabled?: boolean;
}

interface ISelectProps<T extends string> extends Pick<
  ComponentProps<typeof SelectPrimitive.Trigger>,
  'id' | 'className' | 'aria-label' | 'aria-describedby' | 'aria-invalid'
> {
  options: readonly ISelectOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
}

export function Select<T extends string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  disabled,
  className,
  ...triggerProps
}: ISelectProps<T>) {
  return (
    <SelectPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      // Radix types the value as string, but it is always one of `options`
      onValueChange={(next) => onValueChange?.(next as T)}
      name={name}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        className={cn(
          CONTROL_CLASSES,
          'flex h-11 cursor-pointer items-center justify-between gap-2 text-left whitespace-nowrap data-placeholder:text-placeholder md:h-9',
          className,
        )}
        {...triggerProps}
      >
        <span className="truncate">
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <ChevronDownIcon className="text-muted" />
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={4}
          collisionPadding={8}
          className={cn(
            PANEL_CLASSES,
            'max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width)',
          )}
        >
          <SelectPrimitive.Viewport className="p-1">
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                disabled={option.isDisabled}
                className={cn(PANEL_ITEM_CLASSES, 'justify-between')}
              >
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator>
                  <CheckIcon />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

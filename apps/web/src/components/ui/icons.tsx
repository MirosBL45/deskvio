import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type IconPropsType = ComponentProps<'svg'>;

function Icon({ className, ...props }: IconPropsType) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('size-4 shrink-0', className)}
      {...props}
    />
  );
}

export function AlertCircleIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 5v3.5M8 10.75v.25" />
    </Icon>
  );
}

export function ArrowLeftIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M13 8H3M7 4 3 8l4 4" />
    </Icon>
  );
}

export function AssistIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <rect x="2" y="2.5" width="12" height="11" rx="2.5" />
      <path d="M4.75 6h6.5M4.75 9h3.5M10.5 8v2.75" />
    </Icon>
  );
}

export function BellIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M4 11V7.2a4 4 0 0 1 8 0V11l1.2 1.5H2.8z" />
      <path d="M6.5 14.2h3" />
    </Icon>
  );
}

export function BookIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M3 12.8V3.5A1.5 1.5 0 0 1 4.5 2H13v9.5H4.5A1.5 1.5 0 0 0 3 13a1.5 1.5 0 0 0 1.5 1.5H13" />
    </Icon>
  );
}

export function BuildingIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <rect x="3" y="2.5" width="10" height="11" rx="1" />
      <path d="M6 5.5h1M9 5.5h1M6 8h1M9 8h1M7 13.5v-2.5h2v2.5" />
    </Icon>
  );
}

export function ChartIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 13.5h11M4.5 11V8.5M8 11V4.5M11.5 11V7" />
    </Icon>
  );
}

export function CheckIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="m3.5 8.5 3 3 6-7" />
    </Icon>
  );
}

export function CheckCircleIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="m5.25 8.25 1.9 1.9 3.6-4" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />
    </Icon>
  );
}

export function ChevronLeftIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M9.75 4.5 6.25 8l3.5 3.5" />
    </Icon>
  );
}

export function ChevronRightIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="m6.25 4.5 3.5 3.5-3.5 3.5" />
    </Icon>
  );
}

export function ChevronUpIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="m4.5 9.75 3.5-3.5 3.5 3.5" />
    </Icon>
  );
}

export function ClockIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 5v3.2l2.2 1.3" />
    </Icon>
  );
}

export function CloseIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </Icon>
  );
}

export function EyeIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </Icon>
  );
}

export function FileIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M4 2.5h5.5L12 5v8.5H4z" />
      <path d="M9.5 2.5V5H12" />
    </Icon>
  );
}

export function FilterIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 4h11M4.5 8h7M6.5 12h3" />
    </Icon>
  );
}

export function HashIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M6.25 2.5 5.25 13.5M10.75 2.5l-1 11M2.5 6h11M2 10h11" />
    </Icon>
  );
}

export function HomeIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 7.25 8 2.75l5.5 4.5V13a.5.5 0 0 1-.5.5H9.75V10h-3.5v3.5H3a.5.5 0 0 1-.5-.5z" />
    </Icon>
  );
}

export function InboxIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2 9.5h3.2l1 1.8h3.6l1-1.8H14" />
      <path d="M3.6 3.5h8.8L14 9.5v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-3z" />
    </Icon>
  );
}

export function LinkIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M6.5 9.5l3-3M7 4.5l1-1a2.8 2.8 0 0 1 4 4l-1 1M9 11.5l-1 1a2.8 2.8 0 0 1-4-4l1-1" />
    </Icon>
  );
}

export function LockIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <rect x="3.25" y="7" width="9.5" height="6.75" rx="1.5" />
      <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" />
    </Icon>
  );
}

export function LogOutIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M6 13.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H6M10.5 11l3-3-3-3M13.5 8H6" />
    </Icon>
  );
}

export function MenuIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </Icon>
  );
}

export function MoreIcon(props: IconPropsType) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <circle cx="3.5" cy="8" r="1.25" />
      <circle cx="8" cy="8" r="1.25" />
      <circle cx="12.5" cy="8" r="1.25" />
    </Icon>
  );
}

export function PauseIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M6 4.5v7M10 4.5v7" />
    </Icon>
  );
}

export function PlusIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M8 3v10M3 8h10" />
    </Icon>
  );
}

export function RefreshIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M13 2.75v3.5H9.5" />
      <path d="M12.6 6.25A5 5 0 1 0 13 10" />
    </Icon>
  );
}

export function SearchIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3 3" />
    </Icon>
  );
}

export function SettingsIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 4.5h6.5M12.5 4.5h1M2.5 11.5h1.5M7 11.5h6.5" />
      <circle cx="10.75" cy="4.5" r="1.5" />
      <circle cx="5.5" cy="11.5" r="1.5" />
    </Icon>
  );
}

export function ShieldIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M8 1.75l5 1.9v3.9c0 3.1-2.1 5.5-5 6.7-2.9-1.2-5-3.6-5-6.7v-3.9z" />
    </Icon>
  );
}

export function SpinnerIcon({ className, ...props }: IconPropsType) {
  return (
    <Icon strokeWidth={2} className={cn('animate-spin', className)} {...props}>
      <circle cx="8" cy="8" r="6" strokeOpacity={0.35} />
      <path d="M14 8a6 6 0 0 0-6-6" />
    </Icon>
  );
}

export function TicketIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M2.5 4.5h11v2.1a1.4 1.4 0 0 0 0 2.8v2.1h-11V9.4a1.4 1.4 0 0 0 0-2.8z" />
    </Icon>
  );
}

export function TrashIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.2a1 1 0 0 0 1 .8h3.8a1 1 0 0 0 1-.8l.6-8.2" />
    </Icon>
  );
}

export function UserIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="5.5" r="2.5" />
      <path d="M3 13.5c.7-2.3 2.6-3.5 5-3.5s4.3 1.2 5 3.5" />
    </Icon>
  );
}

export function UsersIcon(props: IconPropsType) {
  return (
    <Icon {...props}>
      <circle cx="6" cy="6" r="2.2" />
      <path d="M2 13c.6-2 2-3 4-3s3.4 1 4 3" />
      <path d="M10.5 4a2 2 0 0 1 0 4M12 10.2c1 .4 1.7 1.3 2 2.8" />
    </Icon>
  );
}

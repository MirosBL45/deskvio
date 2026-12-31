import type { ReactNode } from 'react';

interface ISystemEventProps {
  icon: ReactNode;
  /** Wrap people and values in `<strong>` */
  children: ReactNode;
}

/** Status, assignment and similar changes between the messages of a thread */
export function SystemEvent({ icon, children }: ISystemEventProps) {
  return (
    <div className="flex items-start gap-2 text-label font-normal text-muted md:pl-11 [&_strong]:font-medium [&_strong]:text-foreground [&_svg]:mt-px [&_svg]:size-3.5">
      {icon}
      <span>{children}</span>
    </div>
  );
}

import type { ReactNode } from 'react';

interface IShowcaseSectionProps {
  title: string;
  children: ReactNode;
}

export function ShowcaseSection({ title, children }: IShowcaseSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-title">{title}</h2>
      <div className="flex flex-col gap-6 rounded-lg border bg-surface p-4 md:p-6">{children}</div>
    </section>
  );
}

interface IShowcaseRowProps {
  label: string;
  children: ReactNode;
}

export function ShowcaseRow({ label, children }: IShowcaseRowProps) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-label text-muted">{label}</h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

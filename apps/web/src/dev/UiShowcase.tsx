import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { Logo, LogoMark } from '@/components/ui/Logo';
import { Toaster } from '@/components/ui/Toaster';
import { ButtonsSection } from '@/dev/ButtonsSection';
import { DataSection } from '@/dev/DataSection';
import { FormsSection } from '@/dev/FormsSection';
import { LabelsSection, NavigationSection } from '@/dev/LabelsSection';
import { OverlaysSection } from '@/dev/OverlaysSection';
import { TicketContentSection } from '@/dev/TicketContentSection';

export default function UiShowcase() {
  return (
    <main className="mx-auto flex max-w-300 flex-col gap-10 px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-page-title">UI components</h1>
        <LanguageSwitcher />
      </header>
      <div className="flex flex-wrap gap-4">
        <span className="flex items-center rounded-lg border bg-surface p-6">
          <Logo />
        </span>
        <span className="flex items-center rounded-lg bg-foreground p-6">
          <Logo on="dark" />
        </span>
        <span className="flex items-center rounded-lg border bg-surface p-6">
          <LogoMark />
        </span>
      </div>
      <ButtonsSection />
      <FormsSection />
      <LabelsSection />
      <NavigationSection />
      <OverlaysSection />
      <DataSection />
      <TicketContentSection />
      <Toaster />
    </main>
  );
}

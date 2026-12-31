import { AssistBlock } from '@/components/tickets/AssistBlock';
import { InternalNote } from '@/components/tickets/InternalNote';
import { SystemEvent } from '@/components/tickets/SystemEvent';
import { Button } from '@/components/ui/Button';
import { ClockIcon, UserIcon } from '@/components/ui/icons';
import { ShowcaseRow, ShowcaseSection } from '@/dev/ShowcaseSection';

export function TicketContentSection() {
  return (
    <ShowcaseSection title="Ticket content">
      <AssistBlock
        title="Summary"
        meta="5 messages · 2m ago"
        action={
          <Button variant="ghost" size="sm">
            Regenerate
          </Button>
        }
      >
        Laura was charged twice for the March invoice and asks for a refund of the second payment.
      </AssistBlock>
      <InternalNote>Finance confirmed the duplicate charge. Refund goes out today.</InternalNote>
      <SystemEvent icon={<UserIcon />}>
        <strong>Marko Petrović</strong> assigned this ticket to <strong>Stefan Ilić</strong> · 10:24
      </SystemEvent>
      <SystemEvent icon={<ClockIcon />}>
        Status changed from <strong>New</strong> to <strong>Open</strong> · 10:26
      </SystemEvent>
      <ShowcaseRow label="list rows: selected, unread (with the left strip), default">
        <div className="w-full overflow-hidden rounded-lg border">
          <p className="border-b bg-selected px-4 py-3">Selected row</p>
          <p className="flex items-center gap-2 border-b bg-unread px-4 py-3 font-medium inset-shadow-[3px_0] inset-shadow-unread-border">
            Unread row
            <span className="ml-auto size-2 rounded-full bg-primary" />
          </p>
          <p className="px-4 py-3">Default row</p>
        </div>
      </ShowcaseRow>
    </ShowcaseSection>
  );
}

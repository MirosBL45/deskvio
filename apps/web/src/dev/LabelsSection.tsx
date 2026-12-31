import { TICKET_PRIORITIES, TICKET_STATUSES } from '@deskvio/shared';
import { useState } from 'react';
import { PriorityIndicator } from '@/components/tickets/PriorityIndicator';
import { SlaBadge } from '@/components/tickets/SlaBadge';
import { StatusBadge } from '@/components/tickets/StatusBadge';
import { Avatar, AvatarGroup, type AvatarSizeType } from '@/components/ui/Avatar';
import { Chip } from '@/components/ui/Chip';
import { Count } from '@/components/ui/Count';
import { LockIcon } from '@/components/ui/icons';
import { Kbd } from '@/components/ui/Kbd';
import { PlanBadge } from '@/components/ui/PlanBadge';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { ShowcaseRow, ShowcaseSection } from '@/dev/ShowcaseSection';

const AVATAR_SIZES: AvatarSizeType[] = [20, 24, 28, 32, 40];

const PEOPLE = [
  { name: 'Marko Petrović' },
  { name: 'Stefan Ilić' },
  { name: 'Laura Bennett' },
  { name: 'Ana Kovač' },
  { name: 'Jonas Weber' },
  { name: 'Mia Novak' },
];

export function LabelsSection() {
  return (
    <ShowcaseSection title="Badges and people">
      <ShowcaseRow label="ticket status">
        {TICKET_STATUSES.map((status) => (
          <StatusBadge key={status} status={status} />
        ))}
      </ShowcaseRow>
      <ShowcaseRow label="priority, and icon only with a tooltip">
        {TICKET_PRIORITIES.map((priority) => (
          <PriorityIndicator key={priority} priority={priority} />
        ))}
        {TICKET_PRIORITIES.map((priority) => (
          <PriorityIndicator key={priority} priority={priority} isIconOnly />
        ))}
      </ShowcaseRow>
      <ShowcaseRow label="SLA">
        <SlaBadge state="ON_TRACK" />
        <SlaBadge state="AT_RISK" time="42m" />
        <SlaBadge state="BREACHED" time="1h 10m" />
        <SlaBadge state="PAUSED" />
      </ShowcaseRow>
      <ShowcaseRow label="plan, chips, count, kbd">
        <PlanBadge plan="FREE" />
        <PlanBadge plan="PRO" />
        <Chip>refund</Chip>
        <Chip variant="outline">Supervisor</Chip>
        <Count>12</Count>
        <Kbd>/</Kbd>
        <Kbd>Esc</Kbd>
      </ShowcaseRow>
      <ShowcaseRow label="avatar sizes">
        {AVATAR_SIZES.map((size) => (
          <Avatar key={size} name="Laura Bennett" size={size} />
        ))}
      </ShowcaseRow>
      <ShowcaseRow label="avatar colors, image, broken image, presence, group">
        {PEOPLE.map((person) => (
          <Avatar key={person.name} name={person.name} />
        ))}
        <Avatar name="Deskvio" src="/favicon.svg" />
        <Avatar name="Broken Image" src="/missing.webp" />
        <Avatar name="Marko Petrović" presence="ONLINE" />
        <Avatar name="Stefan Ilić" presence="AWAY" />
        <Avatar name="Laura Bennett" presence="OFFLINE" />
        <AvatarGroup people={PEOPLE} />
      </ShowcaseRow>
    </ShowcaseSection>
  );
}

export function NavigationSection() {
  const [mode, setMode] = useState<'reply' | 'note'>('reply');

  return (
    <ShowcaseSection title="Tabs and segmented control">
      <Tabs defaultValue="open">
        <TabsList aria-label="Requests">
          <TabsTrigger value="open">
            Open <Count>4</Count>
          </TabsTrigger>
          <TabsTrigger value="waiting">Waiting for your reply</TabsTrigger>
          <TabsTrigger value="solved">Solved</TabsTrigger>
          <TabsTrigger value="disabled" disabled>
            Disabled
          </TabsTrigger>
        </TabsList>
        <TabsContent value="open" className="pt-3">
          Open requests
        </TabsContent>
        <TabsContent value="waiting" className="pt-3">
          Requests that wait for a reply
        </TabsContent>
        <TabsContent value="solved" className="pt-3">
          Solved requests
        </TabsContent>
      </Tabs>
      <div>
        <SegmentedControl
          label="Reply type"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: 'reply', label: 'Public reply' },
            {
              value: 'note',
              label: (
                <>
                  <LockIcon className="size-3.5" />
                  Internal note
                </>
              ),
            },
          ]}
        />
      </div>
    </ShowcaseSection>
  );
}

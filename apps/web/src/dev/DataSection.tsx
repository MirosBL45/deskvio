import type { TicketPriorityType, TicketStatusType } from '@deskvio/shared';
import { useState } from 'react';
import { PriorityIndicator } from '@/components/tickets/PriorityIndicator';
import { StatusBadge } from '@/components/tickets/StatusBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { CheckIcon, SearchIcon } from '@/components/ui/icons';
import { LoadMoreButton } from '@/components/ui/LoadMoreButton';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/Table';
import { ShowcaseRow, ShowcaseSection } from '@/dev/ShowcaseSection';

interface ISampleTicket {
  id: string;
  subject: string;
  requester: string;
  status: TicketStatusType;
  priority: TicketPriorityType;
}

const TICKETS: ISampleTicket[] = [
  {
    id: 'TM-1043',
    subject: 'Charged twice for March invoice',
    requester: 'Laura Bennett',
    status: 'NEW',
    priority: 'URGENT',
  },
  {
    id: 'TM-1042',
    subject: 'Cannot export the project board',
    requester: 'Jonas Weber',
    status: 'OPEN',
    priority: 'HIGH',
  },
  {
    id: 'TM-1039',
    subject: 'How do I change the workspace name?',
    requester: 'Ana Kovač',
    status: 'SOLVED',
    priority: 'LOW',
  },
];

function TicketTable() {
  const [selected, setSelected] = useState<readonly string[]>(['TM-1042']);
  const [page, setPage] = useState(1);

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <tr>
            <TableHead className="w-10" aria-label="Selection" />
            <TableHead>ID</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Requester</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
          </tr>
        </TableHeader>
        <TableBody>
          {TICKETS.map((ticket) => (
            <TableRow key={ticket.id} isSelected={selected.includes(ticket.id)}>
              <TableCell className="pl-3">
                <Checkbox
                  aria-label={`Select ${ticket.id}`}
                  checked={selected.includes(ticket.id)}
                  onCheckedChange={() => toggle(ticket.id)}
                />
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted tabular-nums">
                {ticket.id}
              </TableCell>
              <TableCell className="min-w-60 font-medium">{ticket.subject}</TableCell>
              <TableCell>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <Avatar name={ticket.requester} size={24} />
                  {ticket.requester}
                </span>
              </TableCell>
              <TableCell>
                <StatusBadge status={ticket.status} />
              </TableCell>
              <TableCell>
                <PriorityIndicator priority={ticket.priority} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="border-t px-3 py-2.5">
        <Pagination page={page} pageSize={25} total={1312} onPageChange={setPage} />
      </div>
    </div>
  );
}

export function DataSection() {
  const [isLoading, setIsLoading] = useState(false);

  function simulateLoading() {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 2000);
  }

  return (
    <ShowcaseSection title="Data display">
      <TicketTable />
      <ShowcaseRow label="load more">
        <LoadMoreButton detail="25 of 312" isLoading={isLoading} onClick={simulateLoading} />
      </ShowcaseRow>
      <ShowcaseRow label="skeleton">
        <Skeleton className="size-8 rounded-full" />
        <span className="flex w-60 flex-col gap-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </span>
      </ShowcaseRow>
      <div className="grid gap-4 md:grid-cols-3">
        <EmptyState
          className="rounded-lg border"
          icon={<SearchIcon />}
          title="No tickets match these filters"
          description="Try a wider date range or clear a filter."
          action={<Button>Clear filters</Button>}
        />
        <EmptyState
          className="rounded-lg border"
          icon={<CheckIcon />}
          tone="success"
          title="All caught up"
          description="New tickets show up here as they arrive."
        />
        <ErrorState
          className="rounded-lg border"
          title="Couldn't load tickets"
          detail="Request ID 8f2c-41d0"
          isRetrying={isLoading}
          onRetry={simulateLoading}
        />
      </div>
    </ShowcaseSection>
  );
}

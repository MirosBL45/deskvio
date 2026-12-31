import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogTrigger,
} from '@/components/ui/AlertDialog';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { ChoiceField } from '@/components/ui/ChoiceField';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/Dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import { Field } from '@/components/ui/Field';
import { IconButton } from '@/components/ui/IconButton';
import { FilterIcon, LinkIcon, MoreIcon, TrashIcon, UserIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/Input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import { Select } from '@/components/ui/Select';
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetTrigger,
} from '@/components/ui/Sheet';
import { showToast } from '@/components/ui/show-toast';
import { Textarea } from '@/components/ui/Textarea';
import { Tooltip } from '@/components/ui/Tooltip';
import { ShowcaseRow, ShowcaseSection } from '@/dev/ShowcaseSection';

const PRIORITY_OPTIONS = [
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Dialog</Button>
      </DialogTrigger>
      <DialogContent title="Invite teammates" description="They get an email with a link">
        <DialogBody>
          <Field label="Email">{(control) => <Input {...control} autoFocus type="email" />}</Field>
          <Field label="Priority">
            {(control) => <Select {...control} options={PRIORITY_OPTIONS} defaultValue="medium" />}
          </Field>
          <Field label="Message" isOptional>
            {(control) => <Textarea {...control} />}
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <Button variant="primary">Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AlertDialogExample() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Confirm dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        title="Delete TM-1042?"
        description="The ticket, its messages and attachments are removed for everyone."
        cancelLabel="Cancel"
        action={
          <AlertDialogClose asChild>
            <Button variant="destructive">Delete ticket</Button>
          </AlertDialogClose>
        }
      >
        <ChoiceField label="Tell the customer">
          {(control) => <Checkbox {...control} defaultChecked />}
        </ChoiceField>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function SheetExample() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>
          <FilterIcon />
          Bottom sheet
        </Button>
      </SheetTrigger>
      <SheetContent title="Filters">
        <SheetBody>
          <Field label="Priority">
            {(control) => <Select {...control} options={PRIORITY_OPTIONS} defaultValue="high" />}
          </Field>
        </SheetBody>
        <SheetFooter>
          <Button className="flex-1">Clear</Button>
          <SheetClose asChild>
            <Button variant="primary" className="flex-1">
              Show 12 tickets
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function MenuExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton label="More actions">
          <MoreIcon />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem icon={<UserIcon />} shortcut="I">
          Assign to me
        </DropdownMenuItem>
        <DropdownMenuItem icon={<LinkIcon />}>Copy ticket link</DropdownMenuItem>
        <DropdownMenuItem icon={<FilterIcon />} disabled>
          Disabled item
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<TrashIcon />} isDestructive>
          Delete ticket
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ToastExamples() {
  return (
    <ShowcaseRow label="toasts: bottom right on desktop, top on mobile">
      <Button
        onClick={() =>
          showToast({
            variant: 'success',
            title: 'Reply sent to Laura Bennett',
            description: 'TM-1042 moved to Pending',
            action: { label: 'Undo', onClick: () => undefined },
          })
        }
      >
        Success toast
      </Button>
      <Button
        onClick={() =>
          showToast({
            variant: 'error',
            title: "Couldn't send reply",
            description: 'Connection lost. Your draft is saved.',
            action: { label: 'Retry', onClick: () => undefined },
          })
        }
      >
        Error toast
      </Button>
      <Button onClick={() => showToast({ variant: 'info', title: 'TM-1043 assigned to you' })}>
        Info toast
      </Button>
    </ShowcaseRow>
  );
}

export function OverlaysSection() {
  return (
    <ShowcaseSection title="Overlays">
      <ShowcaseRow label="dialogs, sheet, menu, popover, tooltip">
        <DialogExample />
        <AlertDialogExample />
        <SheetExample />
        <MenuExample />
        <Popover>
          <PopoverTrigger asChild>
            <Button>Popover</Button>
          </PopoverTrigger>
          <PopoverContent>Any content on the floating panel.</PopoverContent>
        </Popover>
        <Tooltip content="First response due 14:30">
          <Button variant="ghost">Tooltip</Button>
        </Tooltip>
      </ShowcaseRow>
      <ToastExamples />
    </ShowcaseSection>
  );
}

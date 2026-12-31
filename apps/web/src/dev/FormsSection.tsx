import { useState } from 'react';
import { Checkbox } from '@/components/ui/Checkbox';
import { ChoiceField } from '@/components/ui/ChoiceField';
import { Field } from '@/components/ui/Field';
import { SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/Input';
import { Kbd } from '@/components/ui/Kbd';
import { Radio, RadioGroup } from '@/components/ui/RadioGroup';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { Textarea } from '@/components/ui/Textarea';
import { ShowcaseSection } from '@/dev/ShowcaseSection';

const CATEGORIES = [
  { value: 'billing', label: 'Billing' },
  { value: 'bug', label: 'Bug report' },
  { value: 'account', label: 'Account and access' },
  { value: 'legacy', label: 'Legacy (disabled)', isDisabled: true },
];

const MAX_LENGTH = 2000;

function TextFields() {
  const [text, setText] = useState('I was charged twice for March.');

  return (
    <div className="grid items-start gap-5 md:grid-cols-3">
      <Field label="Subject" hint="One short sentence">
        {(control) => <Input {...control} placeholder="What is it about?" />}
      </Field>
      <Field label="Work email" hint="This hint is replaced" error="Enter a valid email address">
        {(control) => <Input {...control} type="email" defaultValue="laura@" />}
      </Field>
      <Field label="Company" isOptional>
        {(control) => <Input {...control} disabled defaultValue="Taskmint" />}
      </Field>
      <Field label="Search">
        {(control) => (
          <Input
            {...control}
            type="search"
            placeholder="Search tickets"
            startIcon={<SearchIcon />}
            endAdornment={<Kbd>/</Kbd>}
          />
        )}
      </Field>
      <Field label="Category">
        {(control) => <Select {...control} options={CATEGORIES} placeholder="Choose a category" />}
      </Field>
      <Field label="Category" error="Choose a category">
        {(control) => <Select {...control} options={CATEGORIES} defaultValue="billing" />}
      </Field>
      <Field label="Category (disabled)">
        {(control) => <Select {...control} options={CATEGORIES} defaultValue="bug" disabled />}
      </Field>
      <Field label="Description" labelAside={`${text.length} / ${MAX_LENGTH}`}>
        {(control) => (
          <Textarea
            {...control}
            maxLength={MAX_LENGTH}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        )}
      </Field>
      <Field label="Description" error="Describe the problem">
        {(control) => <Textarea {...control} />}
      </Field>
    </div>
  );
}

export function FormsSection() {
  return (
    <ShowcaseSection title="Form controls">
      <TextFields />
      <div className="grid items-start gap-5 md:grid-cols-3">
        <div className="flex flex-col md:gap-3">
          <ChoiceField label="Send satisfaction survey" hint="Sent when the ticket is solved">
            {(control) => <Checkbox {...control} defaultChecked />}
          </ChoiceField>
          <ChoiceField label="Unchecked">{(control) => <Checkbox {...control} />}</ChoiceField>
          <ChoiceField label="Some rows selected">
            {(control) => <Checkbox {...control} defaultChecked="indeterminate" />}
          </ChoiceField>
          <ChoiceField label="Disabled" isDisabled>
            {(control) => <Checkbox {...control} />}
          </ChoiceField>
          <ChoiceField label="Disabled and checked" isDisabled>
            {(control) => <Checkbox {...control} defaultChecked />}
          </ChoiceField>
        </div>
        <RadioGroup defaultValue="agent" aria-label="Role">
          <ChoiceField label="Agent" hint="Replies to tickets">
            {(control) => <Radio {...control} value="agent" />}
          </ChoiceField>
          <ChoiceField label="Supervisor">
            {(control) => <Radio {...control} value="supervisor" />}
          </ChoiceField>
          <ChoiceField label="Disabled" isDisabled>
            {(control) => <Radio {...control} value="disabled" />}
          </ChoiceField>
        </RadioGroup>
        <div className="flex flex-col md:gap-3">
          <ChoiceField
            label="Email notifications"
            hint="When a ticket is assigned to you"
            controlSide="end"
          >
            {(control) => <Switch {...control} defaultChecked />}
          </ChoiceField>
          <ChoiceField label="Off" controlSide="end">
            {(control) => <Switch {...control} />}
          </ChoiceField>
          <ChoiceField label="Disabled" controlSide="end" isDisabled>
            {(control) => <Switch {...control} />}
          </ChoiceField>
          <ChoiceField label="Disabled and on" controlSide="end" isDisabled>
            {(control) => <Switch {...control} defaultChecked />}
          </ChoiceField>
        </div>
      </div>
    </ShowcaseSection>
  );
}

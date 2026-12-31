import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Button, type ButtonVariantType } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { LinkIcon, MoreIcon, PlusIcon } from '@/components/ui/icons';
import { ShowcaseRow, ShowcaseSection } from '@/dev/ShowcaseSection';

const VARIANTS: ButtonVariantType[] = ['primary', 'secondary', 'ghost', 'destructive', 'link'];

export function ButtonsSection() {
  const [isSending, setIsSending] = useState(false);

  return (
    <ShowcaseSection title="Buttons">
      {VARIANTS.map((variant) => (
        <ShowcaseRow key={variant} label={variant}>
          <Button variant={variant}>Create ticket</Button>
          <Button variant={variant}>
            <PlusIcon />
            With icon
          </Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
          <Button variant={variant} isLoading loadingLabel="Sending…">
            Send reply
          </Button>
        </ShowcaseRow>
      ))}
      <ShowcaseRow label="sizes: sm, md, lg">
        <Button variant="primary" size="sm">
          Small
        </Button>
        <Button variant="primary">Medium</Button>
        <Button variant="primary" size="lg">
          Large
        </Button>
      </ShowcaseRow>
      <ShowcaseRow label="icon buttons with a tooltip">
        <IconButton label="Copy ticket link">
          <LinkIcon />
        </IconButton>
        <IconButton label="More actions" variant="ghost">
          <MoreIcon />
        </IconButton>
        <IconButton label="More actions" variant="ghost" size="sm">
          <MoreIcon />
        </IconButton>
        <IconButton label="Unavailable" disabled>
          <PlusIcon />
        </IconButton>
      </ShowcaseRow>
      <ShowcaseRow label="loading on click keeps the width; asChild renders a link">
        <Button
          variant="primary"
          isLoading={isSending}
          loadingLabel="Sending…"
          onClick={() => {
            setIsSending(true);
            window.setTimeout(() => setIsSending(false), 2000);
          }}
        >
          Send reply and set to pending
        </Button>
        <Button asChild>
          <Link to="/">Router link</Link>
        </Button>
      </ShowcaseRow>
    </ShowcaseSection>
  );
}

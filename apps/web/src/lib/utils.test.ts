import { describe, expect, it } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
  it('keeps a custom text size next to a text color', () => {
    expect(cn('text-body text-muted')).toBe('text-body text-muted');
  });

  it('lets the last custom size, color and shadow win', () => {
    expect(cn('text-body', 'text-small')).toBe('text-small');
    expect(cn('text-control text-muted', 'text-label')).toBe('text-muted text-label');
    expect(cn('text-muted', 'text-foreground')).toBe('text-foreground');
    expect(cn('rounded-md', 'rounded-tile')).toBe('rounded-tile');
    expect(cn('shadow-popover', 'shadow-modal')).toBe('shadow-modal');
  });

  it('skips falsy values', () => {
    expect(cn('p-2', false, undefined, 'p-4')).toBe('p-4');
  });
});

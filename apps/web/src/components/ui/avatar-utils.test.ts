import { describe, expect, it } from 'vitest';
import { getAvatarColor, getInitials } from '@/components/ui/avatar-utils';

describe('getInitials', () => {
  it('uses the first and the last word', () => {
    expect(getInitials('Laura Bennett')).toBe('LB');
    expect(getInitials('Ana Marija Kovač')).toBe('AK');
  });

  it('returns one letter for a single word', () => {
    expect(getInitials('marko')).toBe('M');
  });

  it('ignores extra spaces and keeps Serbian letters', () => {
    expect(getInitials('  željko   šarić ')).toBe('ŽŠ');
  });

  it('returns an empty string for an empty name', () => {
    expect(getInitials('   ')).toBe('');
  });
});

describe('getAvatarColor', () => {
  it('is stable for the same person, regardless of case and spaces', () => {
    expect(getAvatarColor('Laura Bennett')).toBe(getAvatarColor(' laura bennett '));
  });

  it('spreads different people over several colors', () => {
    const names = ['Laura Bennett', 'Marko Petrović', 'Stefan Ilić', 'Ana Kovač', 'Jonas Weber'];
    expect(new Set(names.map(getAvatarColor)).size).toBeGreaterThan(1);
  });
});

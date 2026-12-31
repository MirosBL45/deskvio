import { describe, expect, it } from 'vitest';
import { getPaginationItems } from '@/components/ui/pagination-items';

describe('getPaginationItems', () => {
  it('shows every page when there are few', () => {
    expect(getPaginationItems(1, 1)).toEqual([1]);
    expect(getPaginationItems(2, 3)).toEqual([1, 2, 3]);
    expect(getPaginationItems(1, 4)).toEqual([1, 2, 3, 4]);
  });

  it('collapses the end on the first page', () => {
    expect(getPaginationItems(1, 13)).toEqual([1, 2, 3, 'gap-end', 13]);
  });

  it('collapses the start on the last page', () => {
    expect(getPaginationItems(13, 13)).toEqual([1, 'gap-start', 11, 12, 13]);
  });

  it('collapses both sides in the middle', () => {
    expect(getPaginationItems(6, 13)).toEqual([1, 'gap-start', 5, 6, 7, 'gap-end', 13]);
  });

  it('shows the page instead of a gap that would hide only one', () => {
    expect(getPaginationItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('returns nothing without pages', () => {
    expect(getPaginationItems(1, 0)).toEqual([]);
  });
});

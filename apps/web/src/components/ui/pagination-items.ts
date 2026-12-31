export type PaginationItemType = number | 'gap-start' | 'gap-end';

const WINDOW_SIZE = 3;

/** Page buttons to show: first, last and three around the current one, e.g. 1 … 5 6 7 … 13 */
export function getPaginationItems(page: number, pageCount: number): PaginationItemType[] {
  const lastStart = Math.max(1, pageCount - WINDOW_SIZE + 1);
  const start = Math.min(Math.max(1, page - 1), lastStart);
  const end = Math.min(pageCount, start + WINDOW_SIZE - 1);

  const items: PaginationItemType[] = [];

  if (start > 1) items.push(1);
  // A gap that hides a single page is as wide as the page itself
  if (start === 3) items.push(2);
  if (start > 3) items.push('gap-start');

  for (let current = start; current <= end; current += 1) items.push(current);

  if (end === pageCount - 2) items.push(pageCount - 1);
  if (end < pageCount - 2) items.push('gap-end');
  if (end < pageCount) items.push(pageCount);

  return items;
}

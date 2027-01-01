import { useLocation, useMatches } from '@tanstack/react-router';
import { findActiveItem, type INavMatcher } from '@/components/layout/navigation/find-active-item';

export function useActiveItem<TItem extends INavMatcher>(
  items: readonly TItem[],
): TItem | undefined {
  const routePath = useMatches({ select: (matches) => matches.at(-1)?.fullPath ?? '' });
  const search = useLocation({ select: (location) => location.search });
  return findActiveItem(items, routePath, search);
}

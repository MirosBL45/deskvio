export interface INavMatcher {
  /**
   * Route patterns (`fullPath`) the item stands for, with everything below them.
   * An index route ends with `/`, so its pattern matches only that page.
   */
  paths: readonly string[];
  /** Search params the page must have, e.g. an inbox view */
  search?: Readonly<Record<string, string>>;
}

function isWithin(routePath: string, path: string): boolean {
  return routePath === path || routePath.startsWith(`${path}/`);
}

/** The item for the current page; one that also matches the search params wins over the plain path */
export function findActiveItem<TItem extends INavMatcher>(
  items: readonly TItem[],
  routePath: string,
  search: Readonly<Record<string, unknown>> = {},
): TItem | undefined {
  const matching = items.filter(
    (item) =>
      item.paths.some((path) => isWithin(routePath, path)) &&
      Object.entries(item.search ?? {}).every(([key, value]) => search[key] === value),
  );
  return matching.find((item) => item.search) ?? matching[0];
}

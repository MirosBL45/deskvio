import { useCallback, useSyncExternalStore } from 'react';

/** Same value as `--breakpoint-md` in globals.css; prefer `md:` classes where CSS is enough */
export const DESKTOP_QUERY = '(min-width: 721px)';

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

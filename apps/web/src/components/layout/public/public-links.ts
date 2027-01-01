import { linkOptions } from '@tanstack/react-router';

/** Sections of the landing page; the sections themselves arrive in 01-03 */
export const LANDING_SECTIONS = [
  { id: 'features', link: linkOptions({ to: '/', hash: 'features' }) },
  { id: 'pricing', link: linkOptions({ to: '/', hash: 'pricing' }) },
  { id: 'demoRoles', link: linkOptions({ to: '/', hash: 'demo' }) },
] as const;

/** The page is the same for every section, so a link is current only together with its hash */
export const SECTION_ACTIVE_OPTIONS = { exact: true, includeHash: true } as const;

/** Floating panel shared by Select, DropdownMenu and Popover */
export const PANEL_CLASSES =
  'z-40 rounded-lg border bg-surface shadow-popover duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0';

/** Row shared by Select and DropdownMenu; the highlighted background replaces the focus ring */
export const PANEL_ITEM_CLASSES =
  'flex h-11 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-control outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-placeholder data-highlighted:bg-surface-sunken md:h-8.5';

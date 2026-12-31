const AVATAR_COLORS = ['blue', 'teal', 'amber', 'coral', 'violet'] as const;

export type AvatarColorType = (typeof AVATAR_COLORS)[number];

/** First letters of the first and last word: "Laura Bennett" → "LB" */
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0] ?? '';
  const last = words.length > 1 ? (words.at(-1) ?? '') : '';

  // Spread splits by code point, so an emoji or a rare letter is not cut in half
  return `${[...first][0] ?? ''}${[...last][0] ?? ''}`.toLocaleUpperCase();
}

/** The same name always gets the same color */
export function getAvatarColor(name: string): AvatarColorType {
  let hash = 0;
  for (const character of name.trim().toLowerCase()) {
    hash = (hash * 33 + (character.codePointAt(0) ?? 0)) % 1_000_003;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length] ?? 'blue';
}

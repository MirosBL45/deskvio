import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getAvatarColor, getInitials, type AvatarColorType } from '@/components/ui/avatar-utils';
import { cn } from '@/lib/utils';

export type AvatarSizeType = 20 | 24 | 28 | 32 | 40;
export type PresenceType = 'ONLINE' | 'AWAY' | 'OFFLINE';

const SIZE_CLASSES: Record<AvatarSizeType, string> = {
  20: 'size-5 text-label',
  24: 'size-6 text-label',
  28: 'size-7 text-label',
  32: 'size-8 text-label',
  40: 'size-10 text-control',
};

const COLOR_CLASSES: Record<AvatarColorType, string> = {
  blue: 'bg-avatar-blue text-avatar-blue-text',
  teal: 'bg-avatar-teal text-avatar-teal-text',
  amber: 'bg-avatar-amber text-avatar-amber-text',
  coral: 'bg-avatar-coral text-avatar-coral-text',
  violet: 'bg-avatar-violet text-avatar-violet-text',
};

const PRESENCE_CLASSES: Record<PresenceType, string> = {
  ONLINE: 'bg-success',
  AWAY: 'bg-warning',
  OFFLINE: 'bg-surface inset-ring-[1.5px] inset-ring-border-strong',
};

const AVATAR_CLASSES =
  'relative inline-flex shrink-0 items-center justify-center rounded-full align-middle font-semibold select-none';

interface IAvatarProps {
  name: string;
  src?: string | null;
  size?: AvatarSizeType;
  presence?: PresenceType;
  /** Background the avatar sits on: the ring around the presence dot blends into it */
  on?: 'light' | 'dark';
  className?: string;
}

export function Avatar({ name, src, size = 32, presence, on = 'light', className }: IAvatarProps) {
  const { t } = useTranslation();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const initials = getInitials(name);
  // Two letters do not fit in the small circles
  const visibleInitials = size <= 24 ? initials.slice(0, 1) : initials;

  return (
    <span
      role="img"
      aria-label={presence ? `${name}, ${t(`presence.${presence}`)}` : name}
      className={cn(
        AVATAR_CLASSES,
        SIZE_CLASSES[size],
        COLOR_CLASSES[getAvatarColor(name)],
        className,
      )}
    >
      {src && src !== failedSrc ? (
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          className="size-full rounded-full object-cover"
        />
      ) : (
        visibleInitials
      )}
      {presence && (
        <span
          className={cn(
            'absolute -right-px -bottom-px size-2.5 rounded-full border-2 bg-clip-padding',
            on === 'light' ? 'border-surface' : 'border-sidebar',
            PRESENCE_CLASSES[presence],
          )}
        />
      )}
    </span>
  );
}

interface IAvatarGroupProps {
  people: readonly { name: string; src?: string | null }[];
  /** How many avatars are shown before "+N" */
  max?: number;
  size?: AvatarSizeType;
}

export function AvatarGroup({ people, max = 3, size = 28 }: IAvatarGroupProps) {
  const { t } = useTranslation();
  const hidden = people.length - max;

  return (
    <span className="inline-flex -space-x-1.5">
      {people.slice(0, max).map((person) => (
        <Avatar key={person.name} {...person} size={size} className="ring-2 ring-surface" />
      ))}
      {hidden > 0 && (
        <span
          role="img"
          aria-label={t('avatar.more', { hidden })}
          className={cn(
            AVATAR_CLASSES,
            SIZE_CLASSES[size],
            'bg-surface-sunken text-foreground tabular-nums ring-2 ring-surface',
          )}
        >
          +{hidden}
        </span>
      )}
    </span>
  );
}

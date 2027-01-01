import { createCn } from 'cn/config';

// Without these names `text-body text-muted` would be merged as two conflicting colors
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display',
            'heading-xl',
            'heading-lg',
            'page-title',
            'heading-sm',
            'section-title',
            'subsection',
            'sheet-title',
            'body-lg',
            'body',
            'control',
            'small',
            'label',
          ],
        },
      ],
      rounded: [{ rounded: ['tile'] }],
      shadow: [{ shadow: ['popover', 'modal', 'sheet', 'thumb'] }],
    },
  },
});

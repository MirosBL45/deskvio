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
            'page-title',
            'section-title',
            'subsection',
            'body-lg',
            'body',
            'small',
            'label',
          ],
        },
      ],
      shadow: [{ shadow: ['popover', 'modal', 'sheet', 'thumb'] }],
    },
  },
});

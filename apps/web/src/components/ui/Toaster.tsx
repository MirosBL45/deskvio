import { useTranslation } from 'react-i18next';
import { Toaster as SonnerToaster } from 'sonner';
import { DESKTOP_QUERY, useMediaQuery } from '@/lib/use-media-query';

/** Mount once per layout; toasts are created with `showToast` */
export function Toaster() {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  return (
    <SonnerToaster
      position={isDesktop ? 'bottom-right' : 'top-center'}
      offset={isDesktop ? 24 : { top: 68 }}
      mobileOffset={{ top: 68, left: 12, right: 12 }}
      gap={8}
      containerAriaLabel={t('toast.region')}
      className="z-50! font-sans! [--width:380px]!"
      toastOptions={{ className: 'w-full' }}
    />
  );
}

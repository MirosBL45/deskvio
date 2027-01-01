import type { auth as enAuth } from '@/i18n/locales/en/auth';
import type { TranslationOfType } from '@/i18n/translation-of';

export const auth: TranslationOfType<typeof enAuth> = {
  home: 'Deskvio početna',
  haveAccount: 'Već imaš nalog?',
  logIn: 'Prijavi se',
  footer: '© {{year}} Deskvio · Portfolio projekat, nije komercijalna usluga.',
  demoAccess: 'Demo pristup',
  pages: {
    forgotPassword: 'Resetuj lozinku',
    invite: 'Pridruži se timu',
    login: 'Prijavi se na Deskvio',
    register: 'Napravi Deskvio nalog',
    resetPassword: 'Postavi novu lozinku',
    verifyEmail: 'Potvrdi email',
  },
};

import type { Locale } from './index';

const copy = {
  en: {
    viewReleases: 'View releases on GitHub',
    retryRelease: 'Retry release check',
    autoVersion: 'Latest public release from GitHub',
    releaseNotes: 'Read release notes here',
  },
  fr: {
    viewReleases: 'Voir les versions sur GitHub',
    retryRelease: 'Réessayer la vérification',
    autoVersion: 'Dernière version publique sur GitHub',
    releaseNotes: 'Lire les notes de version ici',
  },
} as const;

export const releaseCopy = (locale: Locale) => copy[locale];

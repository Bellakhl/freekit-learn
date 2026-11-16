import type { Localized } from './types';

export const site = {
  /** Shown in the header and the footer. */
  name: { en: 'FreeKit', ar: 'فري كِت' } as Localized,

  /** Replace with a real address you actually read. */
  email: 'hello@freekit.example.com',

  /** First year the site was published — used in the footer. */
  since: 2026,

  license: {
    name: 'CC BY 4.0',
    url: 'https://creativecommons.org/licenses/by/4.0/',
  },

  /** Repository link shown in the footer. Set to null to hide. */
  repo: null as string | null,
} as const;

import type { Locale } from '@/lib/i18n';
import { en } from './en';
import { ru } from './ru';

export type * from './types';

const content = { en, ru };

export const getContent = (locale: Locale) => content[locale];

import { en } from './en';
import { ru } from './ru';
import type { Dictionary } from './types';

export type { Dictionary };
export const dictionaries = { en, ru } as const;

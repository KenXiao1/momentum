import type { EnglishCatalog, Language, TranslationKey } from './translations';
import { getCatalog } from './catalog';

export type TranslationValue = string | number | boolean | null | undefined;
type TranslationParams = Record<string, TranslationValue>;

type PlaceholderNames<Template extends string> =
  Template extends `${string}{${infer Name}}${infer Rest}`
    ? Name | PlaceholderNames<Rest>
    : never;

export type TranslationArgs<Key extends TranslationKey> = [
  PlaceholderNames<EnglishCatalog[Key]>,
] extends [never]
  ? [params?: undefined]
  : [params: Record<PlaceholderNames<EnglishCatalog[Key]>, TranslationValue>];

export type Translator = <Key extends TranslationKey>(
  key: Key,
  ...args: TranslationArgs<NoInfer<Key>>
) => string;

export function translate<Key extends TranslationKey>(
  language: Language,
  key: Key,
  ...args: TranslationArgs<NoInfer<Key>>
): string {
  // Before a catalog has loaded (see catalog.ts), fall back to English, then
  // to the key itself.
  const template =
    getCatalog(language)?.[key] ?? getCatalog('en')?.[key] ?? key;
  const params: TranslationParams | undefined = args[0];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_match, name: string) => {
    const value = params[name];
    return value === null || value === undefined ? '' : String(value);
  });
}

export function createTranslator(language: Language): Translator {
  return (key, ...args) => translate(language, key, ...args);
}

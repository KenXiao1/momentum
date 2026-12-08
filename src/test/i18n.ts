import { vi, type Mock } from 'vitest';
import { createTranslator, type Translator } from '../i18n/translate';
import type { Language } from '../i18n/translations';

/** Preserve the generic key/parameter contract that Vitest's Mock type erases. */
export function createTranslationMock(
  language: Language,
): Mock<Translator> & Translator {
  return vi.fn(createTranslator(language)) as Mock<Translator> & Translator;
}

/**
 * Loads both UI text catalogs into the current module registry. The test
 * setup does this once; a test that calls `vi.resetModules()` gets a fresh,
 * empty catalog module and must load the catalogs again.
 */
export async function loadUiTextCatalogs(): Promise<void> {
  const { loadLanguage } = await import('../i18n/catalog');
  await Promise.all([loadLanguage('en'), loadLanguage('zh')]);
}

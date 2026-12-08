import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { TranslationKey } from '../../../i18n/translations';
import { enTranslations } from '../../../i18n/locales/en';
import { LoadingFallback } from '../LoadingFallback';

vi.mock('../../../i18n', () => ({
  useI18n: () => ({
    t: (key: TranslationKey) => enTranslations[key],
  }),
}));

describe('LoadingFallback', () => {
  it('renders loading state copy', () => {
    render(<LoadingFallback />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });
});

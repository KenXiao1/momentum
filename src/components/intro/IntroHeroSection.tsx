import { translate } from '../../i18n/translate';
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { IntroIllustrationDeck } from './IntroIllustrationDeck';
import { getIntroTranslations, type IntroLang } from './introTranslations';
import { Button } from '../Button';

interface IntroHeroSectionProps {
  lang: IntroLang;
  onSignIn: () => void;
  onSignUp: () => void;
  onUseLocalMode?: () => void;
  onScrollDown: () => void;
}

export const IntroHeroSection: React.FC<IntroHeroSectionProps> = ({
  lang,
  onSignIn,
  onSignUp,
  onUseLocalMode,
  onScrollDown,
}) => {
  const translations = getIntroTranslations(lang);
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background Decor */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-[600px] w-[600px] rounded-full bg-linear-to-br from-violet-400/20 to-purple-500/20 blur-[100px] dark:from-violet-600/15 dark:to-purple-700/15" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-linear-to-br from-cyan-400/15 to-blue-500/15 blur-[100px] dark:from-cyan-600/10 dark:to-blue-700/10" />

      <div className="relative grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="space-y-10 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 rounded-full border border-black/5 bg-white/50 px-3 py-1.5 shadow-[inner_0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md dark:border-white/10 dark:bg-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34C759] shadow-[0_0_8px_rgba(52,199,89,0.5)]"></span>
            <span className="text-[10px] font-bold tracking-widest text-[#6C6C70] uppercase dark:text-[#98989D]">
              {translations.hero.tag}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl leading-[0.9] font-extrabold tracking-tighter text-ink md:text-8xl">
              {translations.hero.titleline1}
              <br />
              <span className="bg-linear-to-r from-violet-600 via-purple-600 to-primary-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-purple-400 dark:to-primary-400">
                {translations.hero.titleline2}
              </span>
            </h1>
            <p className="mx-auto max-w-lg text-lg leading-relaxed font-medium text-body md:text-xl lg:mx-0">
              {translations.hero.desc}
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-xs flex-col items-center justify-center gap-4 pt-8 sm:flex-row lg:mx-0 lg:justify-start">
            <Button size="lg" fullWidth onClick={onSignIn}>
              <span className="font-semibold">{translations.nav.signIn}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="lg" fullWidth onClick={onSignUp}>
              <span className="font-semibold">{translations.nav.signUp}</span>
            </Button>
          </div>

          {onUseLocalMode && (
            <button
              type="button"
              onClick={onUseLocalMode}
              className="rounded-sm text-xs font-medium text-muted transition hover:text-body hover:underline"
            >
              {translate(lang, 'intro.localMode')}
            </button>
          )}
        </div>

        <div className="flex w-full justify-center lg:justify-end">
          <IntroIllustrationDeck lang={lang} className="w-full" />
        </div>
      </div>

      <button
        type="button"
        onClick={onScrollDown}
        aria-label={translate(lang, 'intro.scrollDown')}
        className="focus-ring absolute bottom-12 animate-float cursor-pointer rounded-full border-0 bg-transparent p-2"
      >
        <ChevronDown
          size={28}
          className="text-[#6C6C70] opacity-50"
          aria-hidden="true"
        />
      </button>
    </section>
  );
};

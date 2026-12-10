import { InlineTranslation } from '../shared/InlineTranslation';
import { type Translator } from '../../i18n';
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface DashboardHeroProps {
  language: 'zh' | 'en';
  /** Omitted when there is no chain to pick yet. */
  nextStepLabel?: string;
  t: Translator;
}

const DashboardHeroComponent: React.FC<DashboardHeroProps> = ({
  nextStepLabel,
  t,
}) => (
  <header
    data-testid="dashboard-hero"
    className="mb-10 max-w-4xl border-b border-line/80 pb-8 text-left md:mb-12 md:pb-10"
  >
    <div className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary-600 uppercase dark:text-primary-300">
      <span className="h-px w-8 bg-primary-500" aria-hidden="true" />
      <span>{t('dashboard.dashboardHero.ctdpProtocol')}</span>
    </div>

    <h1 className="mb-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl">
      Momentum
    </h1>

    <p className="max-w-3xl text-base leading-7 text-body sm:text-lg sm:leading-8">
      <InlineTranslation
        text={t('dashboard.hero.protocolDescription', {
          sacredSeat: '[[sacredSeat]]',
          precedent: '[[precedent]]',
          timeDelay: '[[timeDelay]]',
        })}
        values={{
          sacredSeat: (
            <span className="font-semibold text-primary-500">
              {t('dashboard.hero.sacredSeat')}
            </span>
          ),
          precedent: (
            <span className="font-semibold text-primary-500">
              {t('dashboard.hero.precedent')}
            </span>
          ),
          timeDelay: (
            <span className="font-semibold text-primary-500">
              {t('dashboard.hero.timeDelay')}
            </span>
          ),
        }}
      />
    </p>
    {nextStepLabel && (
      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-muted">
        <ArrowRight size={16} aria-hidden="true" />
        <span>{nextStepLabel}</span>
      </div>
    )}
  </header>
);

export const DashboardHero = React.memo(DashboardHeroComponent);

DashboardHero.displayName = 'DashboardHero';

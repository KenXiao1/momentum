import { Home, Target, Brain, Settings } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { ViewState } from '../../types/app-state';

interface MobileBottomNavProps {
  currentView: ViewState;
  hasActiveSession: boolean;
  onNavigate: (view: ViewState) => void;
  onOpenSettings: () => void;
}

function getTabColorClass(isActive: boolean, disabled: boolean): string {
  if (isActive) return 'text-primary-600 dark:text-primary-400';
  if (disabled) return 'text-gray-300 dark:text-gray-600';
  return 'text-muted';
}

export function MobileBottomNav({
  currentView,
  hasActiveSession,
  onNavigate,
  onOpenSettings,
}: MobileBottomNavProps) {
  const { t } = useI18n();

  const hiddenViews: ViewState[] = [
    'editor',
    'detail',
    'group',
    'taskgroup-editor',
    'focus',
  ];
  if (hiddenViews.includes(currentView)) return null;

  const tabs = [
    {
      id: 'dashboard' as const,
      icon: Home,
      label: t('mobile.mobileBottomNav.home'),
      isActive: currentView === 'dashboard',
      onPress: () => onNavigate('dashboard'),
    },
    {
      id: 'focus' as const,
      icon: Target,
      label: t('mobile.mobileBottomNav.focus'),
      isActive: false,
      disabled: !hasActiveSession,
      onPress: () => onNavigate('focus'),
    },
    {
      id: 'rsip' as const,
      icon: Brain,
      label: t('mobile.mobileBottomNav.rsip'),
      isActive: currentView === 'rsip',
      onPress: () => onNavigate('rsip'),
    },
    {
      id: 'settings' as const,
      icon: Settings,
      label: t('settings.button'),
      isActive: false,
      onPress: onOpenSettings,
    },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line/60 bg-surface/95 backdrop-blur-md"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label={t('mobile.mobileBottomNav.bottomNavigation')}
    >
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const disabled = Boolean('disabled' in tab && tab.disabled);
          const colorClass = getTabColorClass(tab.isActive, disabled);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={tab.onPress}
              disabled={disabled}
              aria-label={tab.label}
              aria-current={tab.isActive ? 'page' : undefined}
              className={`flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 py-2 transition-colors ${colorClass}`}
            >
              <Icon size={20} aria-hidden="true" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

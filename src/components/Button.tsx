import type { ComponentPropsWithRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = ComponentPropsWithRef<'button'> & {
  /**
   * primary: the one main action of a view. secondary: an alternative such
   * as Cancel. tonal: an accented secondary action. ghost: low-emphasis
   * actions in toolbars and button rows. danger: destructive actions.
   */
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const BASE_CLASSES =
  'focus-ring inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';

// Colors come from the theme tokens, so no variant needs a `dark:` class.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white shadow-sm enabled:hover:bg-primary-700 enabled:active:bg-primary-800',
  secondary:
    'border border-line-strong bg-field text-ink enabled:hover:bg-surface-subtle',
  tonal: 'bg-accent/10 text-accent-strong enabled:hover:bg-accent/20',
  ghost: 'text-body enabled:hover:bg-surface-subtle enabled:hover:text-ink',
  danger:
    'bg-red-600 text-white shadow-sm enabled:hover:bg-red-700 enabled:active:bg-red-800',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

/**
 * Text button with the app's shared variants. Pass layout classes (flex-1,
 * mt-4, ...) through className; colors, radius and padding come from
 * variant and size.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return <button type={type} className={classes} {...props} />;
}

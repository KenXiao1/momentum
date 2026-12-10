import { useCallback, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface UseLongPressOptions {
  onLongPress: () => void;
  delay?: number;
}

interface UseLongPressResult {
  isActive: boolean;
  handlers: {
    onPointerDown: () => void;
    onPointerUp: () => void;
    onPointerLeave: () => void;
    onPointerCancel: () => void;
    onClick: (event: MouseEvent) => void;
  };
}

/**
 * 长按交互 hook。按住 `delay` ms 后触发 `onLongPress`，
 * 提前松手或移出则取消。
 *
 * 键盘（Enter/空格）和读屏软件无法"按住"，它们激活按钮时会产生
 * `detail === 0` 的 click，此时直接触发 `onLongPress`。指针点击的
 * `detail` 至少为 1，仍然必须长按。
 */
export function useLongPress({
  onLongPress,
  delay = 700,
}: UseLongPressOptions): UseLongPressResult {
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = useCallback(() => {
    setIsActive(true);
    timerRef.current = setTimeout(() => {
      setIsActive(false);
      onLongPress();
    }, delay);
  }, [delay, onLongPress]);

  const cancel = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsActive(false);
  }, []);

  const activateWithoutPointer = useCallback(
    (event: MouseEvent) => {
      if (event.detail !== 0) return;
      cancel();
      onLongPress();
    },
    [cancel, onLongPress],
  );

  return {
    isActive,
    handlers: {
      onPointerDown: start,
      onPointerUp: cancel,
      onPointerLeave: cancel,
      onPointerCancel: cancel,
      onClick: activateWithoutPointer,
    },
  };
}

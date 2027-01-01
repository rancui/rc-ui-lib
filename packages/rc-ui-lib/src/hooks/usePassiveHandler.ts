import { useEffect } from 'react';
import type { RefObject } from 'react';

const usePassiveHandler = (target: RefObject<HTMLElement | null>, enabled: boolean) => {
  useEffect(() => {
    const element = target.current;
    if (!element || !enabled) return;

    const cancelTouchmove = (event: TouchEvent) => {
      if (event.cancelable) event.preventDefault();
    };
    element.addEventListener('touchmove', cancelTouchmove, { passive: false });
    return () => {
      element.removeEventListener('touchmove', cancelTouchmove);
    };
  }, [target, enabled]);
};

export default usePassiveHandler;

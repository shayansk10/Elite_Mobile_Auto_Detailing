import { useState, useEffect } from 'react';

export function useFooterInView(targetId = 'site-footer'): boolean {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const footerEl = document.getElementById(targetId);
    if (!footerEl) return;

    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];
      if (!entry) return;

      const nextVisible = entry.isIntersecting;
      if (settleTimer) clearTimeout(settleTimer);

      // Brief settle prevents flickering/flashing when resting right on the footer boundary
      settleTimer = setTimeout(() => {
        setIsFooterVisible(nextVisible);
      }, 50);
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '0px 0px -12px 0px',
      threshold: 0,
    });

    observer.observe(footerEl);

    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      observer.disconnect();
    };
  }, [targetId]);

  return isFooterVisible;
}

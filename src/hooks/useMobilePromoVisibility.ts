import { useState, useEffect, RefObject } from 'react';

interface RectBox {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

function rectsOverlap(a: RectBox, b: RectBox, pad = 12): boolean {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

/**
 * Mobile-only (< 1024px) visibility guard for FloatingPromoButton.
 * Desktop (>= 1024px) is never hidden by this hook so desktop behavior stays unchanged.
 *
 * On mobile/tablet (< 1024px), temporarily hides the floating promo button if:
 * - Screen height is too cramped (< 500px, e.g. landscape phone)
 * - Hero primary/secondary CTA buttons ("BOOK YOUR DETAIL" / "VIEW SERVICES") sit in or below the floating zone
 * - Dedicated #special-offer Christmas section or its CTA is already visible in the floating zone
 * - Booking form (#contact form) or service card CTAs overlap the floating button rect
 */
export function useMobilePromoVisibility(asideRef: RefObject<HTMLElement | null>): boolean {
  const [shouldHideForLayout, setShouldHideForLayout] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    // Start hidden on initial mobile load before layout measurement so Hero CTAs never flash-overlap
    return window.innerWidth < 1024;
  });

  useEffect(() => {
    let rafId: number | null = null;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const evaluate = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Preserve exact desktop layout & behavior
      if (vw >= 1024) {
        setShouldHideForLayout(false);
        return;
      }

      // Insufficient vertical screen space (e.g., mobile landscape)
      if (vh < 500) {
        setShouldHideForLayout(true);
        return;
      }

      const asideEl = asideRef.current;
      const promoRect: RectBox = asideEl
        ? asideEl.getBoundingClientRect()
        : vw < 640
          ? { top: vh - 160, bottom: vh - 122, left: 12, right: Math.min(vw - 12, 260) }
          : { top: vh - 114, bottom: vh - 72, left: 24, right: 290 };

      // If element hasn't received layout dimensions yet, estimate safely
      const effectiveRect: RectBox =
        promoRect.bottom - promoRect.top > 0
          ? promoRect
          : vw < 640
            ? { top: vh - 160, bottom: vh - 122, left: 12, right: Math.min(vw - 12, 260) }
            : { top: vh - 114, bottom: vh - 72, left: 24, right: 290 };

      let hide = false;

      // 1. Never overlap or crowd Hero "BOOK YOUR DETAIL" & "VIEW SERVICES" CTAs on mobile
      const heroCtaSelectors = ['#hero-primary-cta', '#hero-secondary-cta'];
      for (const selector of heroCtaSelectors) {
        const el = document.querySelector(selector);
        if (el) {
          const r = el.getBoundingClientRect();
          const isInViewport = r.bottom > 0 && r.top < vh;
          if (isInViewport && r.bottom > effectiveRect.top - 24) {
            hide = true;
            break;
          }
        }
      }

      // 2. Hide when visitor is already viewing the Christmas Offer section (#special-offer)
      if (!hide) {
        const promoSection = document.getElementById('special-offer');
        if (promoSection) {
          const r = promoSection.getBoundingClientRect();
          if (r.top < effectiveRect.bottom + 20 && r.bottom > effectiveRect.top - 20) {
            hide = true;
          }
        }
      }

      // 3. Hide while visitor is interacting with the Contact / Booking form
      if (!hide) {
        const bookingForm = document.querySelector('#contact form');
        if (bookingForm) {
          const r = bookingForm.getBoundingClientRect();
          if (r.top < effectiveRect.bottom + 16 && r.bottom > effectiveRect.top - 16) {
            hide = true;
          }
        }
      }

      // 4. Prevent geometric overlap with floating TEXT US, sticky bar, or service BOOK NOW buttons
      if (!hide) {
        const protectedSelectors = [
          '#mobile-sticky-cta-bar',
          '#global-floating-text-btn',
          '#quote-btn-interior',
          '#quote-btn-exterior',
          '#quote-btn-custom',
          '#homepage-christmas-claim-btn',
        ];
        for (const selector of protectedSelectors) {
          const el = document.querySelector(selector);
          if (el) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && rectsOverlap(effectiveRect, r, 12)) {
              hide = true;
              break;
            }
          }
        }
      }

      setShouldHideForLayout(hide);
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        evaluate();
      });
    };

    // Initial evaluation after layout settles
    scheduleEvaluate();
    settleTimer = setTimeout(evaluate, 150);

    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (settleTimer) clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, [asideRef]);

  return shouldHideForLayout;
}

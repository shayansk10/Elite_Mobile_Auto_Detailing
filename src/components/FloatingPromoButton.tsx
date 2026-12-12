import React, { useRef } from 'react';
import { Snowflake, ArrowRight } from 'lucide-react';
import { useMobilePromoVisibility } from '../hooks/useMobilePromoVisibility';

interface FloatingPromoButtonProps {
  onClaimOffer: () => void;
  isHidden?: boolean;
}

export const FloatingPromoButton: React.FC<FloatingPromoButtonProps> = ({
  onClaimOffer,
  isHidden = false,
}) => {
  const asideRef = useRef<HTMLElement>(null);
  const shouldHideForMobileLayout = useMobilePromoVisibility(asideRef);
  const effectiveHidden = isHidden || shouldHideForMobileLayout;

  return (
    <aside
      ref={asideRef}
      aria-label="Christmas Special Offer Shortcut"
      aria-hidden={effectiveHidden}
      className={`fixed bottom-[calc(7.625rem+env(safe-area-inset-bottom))] left-3 sm:bottom-[calc(4.5rem+env(safe-area-inset-bottom))] sm:left-6 lg:bottom-7 lg:left-7 z-40 max-w-[calc(100vw-1.5rem)] sm:max-w-none transition-opacity duration-300 ease-out ${
        effectiveHidden
          ? 'opacity-0 pointer-events-none invisible'
          : 'opacity-100 pointer-events-auto visible'
      }`}
    >
      <button
        id="global-floating-promo-btn"
        type="button"
        onClick={onClaimOffer}
        tabIndex={effectiveHidden ? -1 : undefined}
        className={`group relative flex items-center gap-1.5 min-[375px]:gap-2 sm:gap-2.5 px-2.5 min-[375px]:px-3 sm:px-4 py-1.5 min-[375px]:py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#0a1428]/95 via-[#0f1f3d]/95 to-[#0a1428]/95 border border-red-400/65 hover:border-cyan-300 text-white font-heading font-extrabold text-[10px] min-[375px]:text-[11px] sm:text-xs tracking-wider uppercase shadow-xl shadow-red-950/50 hover:shadow-cyan-500/35 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md ${
          effectiveHidden ? 'translate-y-2' : 'translate-y-0'
        }`}
        aria-label="Open Christmas Special offer — save $30"
      >
        {/* Pulsing Holiday Beacon */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>

        {/* Snowflake Icon Badge */}
        <div className="w-4 h-4 min-[375px]:w-5 min-[375px]:h-5 sm:w-6 sm:h-6 rounded-full bg-red-500/20 border border-red-400/50 flex items-center justify-center text-red-200 group-hover:text-cyan-200 group-hover:border-cyan-400/50 transition-colors shrink-0">
          <Snowflake className="w-2.5 h-2.5 min-[375px]:w-3 min-[375px]:h-3 text-red-300 group-hover:text-cyan-300 transition-colors" />
        </div>

        {/* Label */}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-300 group-hover:text-white font-black tracking-wide whitespace-nowrap">
          CHRISTMAS SPECIAL – SAVE $30
        </span>

        <ArrowRight className="w-3 h-3 text-cyan-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
      </button>
    </aside>
  );
};

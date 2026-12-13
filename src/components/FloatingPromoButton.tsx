import React from 'react';
import { Snowflake, ArrowRight } from 'lucide-react';

interface FloatingPromoButtonProps {
  onClaimOffer: () => void;
  isHidden?: boolean;
}

export const FloatingPromoButton: React.FC<FloatingPromoButtonProps> = ({
  onClaimOffer,
  isHidden = false,
}) => {
  return (
    <aside
      aria-label="Christmas Special Offer Shortcut"
      aria-hidden={isHidden}
      className={`hidden lg:block fixed bottom-7 left-7 z-40 transition-all duration-300 ease-out ${
        isHidden
          ? 'opacity-0 translate-y-2 pointer-events-none invisible'
          : 'opacity-100 translate-y-0 pointer-events-auto visible'
      }`}
    >
      <button
        id="global-floating-promo-btn"
        type="button"
        onClick={onClaimOffer}
        tabIndex={isHidden ? -1 : undefined}
        className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0a1428]/95 via-[#0f1f3d]/95 to-[#0a1428]/95 border border-red-400/65 hover:border-cyan-300 text-white font-heading font-extrabold text-xs tracking-wider uppercase shadow-xl shadow-red-950/50 hover:shadow-cyan-500/35 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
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

import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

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
      aria-label="Promotional Offer Shortcut"
      aria-hidden={isHidden}
      className={`fixed bottom-20 left-4 sm:left-6 lg:bottom-7 lg:left-7 z-40 transition-all duration-300 ease-out ${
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
        className="group relative flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#091527]/95 via-[#0c1f38]/95 to-[#091527]/95 border border-cyan-400/60 hover:border-cyan-300 text-white font-heading font-extrabold text-[11px] sm:text-xs tracking-wider uppercase shadow-xl shadow-cyan-950/60 hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
        aria-label="Claim 11% OFF promotional offer"
      >
        {/* Pulsing Badge Accent */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
        </span>

        {/* Sparkle Icon Badge */}
        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:bg-cyan-500/30 transition-colors shrink-0">
          <Sparkles className="w-3 h-3 text-cyan-300" />
        </div>

        {/* Text */}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-100 group-hover:text-white font-black tracking-wide whitespace-nowrap">
          11% OFF — CLAIM OFFER
        </span>

        <ArrowRight className="w-3 h-3 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </aside>
  );
};

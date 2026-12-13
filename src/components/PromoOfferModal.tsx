import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  ArrowRight,
  Snowflake,
  ShieldCheck,
  Sparkles,
  Tag
} from 'lucide-react';
import christmasHeroImg from '../assets/images/christmas_luxury_detailing_1797096325413.jpg';
import { SnowDriftCap, ChristmasStringLights, PineBranchAccent } from './WinterDecorations';

const SESSION_STORAGE_KEY = 'elite_christmas_promo_dismissed';

interface PromoOfferModalProps {
  enabled?: boolean;
  isOpenControlled?: boolean;
  onCloseControlled?: () => void;
  onClaimOffer: () => void;
}

const MODAL_SNOWFLAKES = [
  { left: '8%', size: 'w-2 h-2', delay: '0s', duration: '9s', opacity: 'opacity-45' },
  { left: '22%', size: 'w-1.5 h-1.5', delay: '1.8s', duration: '11s', opacity: 'opacity-35' },
  { left: '41%', size: 'w-2 h-2', delay: '3.2s', duration: '10s', opacity: 'opacity-40' },
  { left: '63%', size: 'w-1.5 h-1.5', delay: '0.9s', duration: '12s', opacity: 'opacity-35' },
  { left: '78%', size: 'w-2 h-2', delay: '2.5s', duration: '9.5s', opacity: 'opacity-45' },
  { left: '91%', size: 'w-1.5 h-1.5', delay: '4.1s', duration: '10.5s', opacity: 'opacity-30' },
];

export const PromoOfferModal: React.FC<PromoOfferModalProps> = ({
  enabled = true,
  isOpenControlled,
  onCloseControlled,
  onClaimOffer,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setIsOpen(false);
    if (onCloseControlled) {
      onCloseControlled();
    }
  }, [onCloseControlled]);

  // Show automatically to website visitors once per session when enabled
  useEffect(() => {
    if (!enabled) return;
    try {
      const isDismissed = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!isDismissed) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1100);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [enabled]);

  // Sync external controlled open state (e.g. from Floating Christmas Button)
  useEffect(() => {
    if (isOpenControlled !== undefined) {
      setIsOpen(isOpenControlled);
    }
  }, [isOpenControlled]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  // Prevent background scrolling while popup is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  const handleClaimClick = () => {
    handleClose();
    onClaimOffer();
  };

  if (!isOpen) return null;

  return (
    <div
      id="promo-offer-modal"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto popup-overlay-fade"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="christmas-promo-modal-title"
    >
      <div
        className="relative w-full max-w-[460px] bg-gradient-to-b from-[#091428] via-[#050b16] to-[#03050a] border border-cyan-400/50 rounded-2xl shadow-[0_24px_70px_-15px_rgba(6,182,212,0.45)] my-auto max-h-[92vh] overflow-y-auto popup-card-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Snowfall Backdrop Layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-0" aria-hidden="true">
          {MODAL_SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              className={`animate-snowfall absolute -top-3 rounded-full bg-white ${flake.size} ${flake.opacity}`}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            />
          ))}
        </div>

        {/* Festive Neon Top Trim & Snow Drift Rim */}
        <div className="h-1 w-full bg-gradient-to-r from-red-600 via-cyan-400 to-red-600 relative z-20" />
        <SnowDriftCap variant="card" withIcicles={false} className="absolute top-0 inset-x-0 z-20" />
        <ChristmasStringLights compact className="absolute top-2 inset-x-0 z-20 opacity-90" />
        <PineBranchAccent position="top-left" className="hidden sm:block absolute top-1 left-0 z-10 scale-75 origin-top-left opacity-80" />

        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-3.5 right-3.5 z-30 p-2 rounded-full bg-slate-950/85 border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-400 transition-colors cursor-pointer backdrop-blur-sm"
          aria-label="Close Christmas special offer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Flyer-Inspired Holiday Visual Header */}
        <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-gradient-to-br from-[#071529] via-[#091e3a] to-[#030712]">
          <img
            src={christmasHeroImg}
            alt="Luxury vehicle detailed beside illuminated Christmas tree in winter snow"
            className="w-full h-full object-cover object-center opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b16] via-[#050b16]/35 to-black/35" />

          {/* Top-Left Brand + Holiday Pill */}
          <div className="absolute top-3.5 left-3.5 right-12 flex flex-wrap items-center gap-2 z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/95 border border-red-400/60 text-white font-heading font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider shadow-lg shadow-red-950/60">
              <Snowflake className="w-3 h-3 text-white" />
              <span>Christmas Special</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Elite Mobile Auto Detailing</span>
            </span>
          </div>
        </div>

        {/* Popup Main Content */}
        <div className="relative z-10 px-5 sm:px-7 pb-6 pt-2 text-center space-y-4">
          {/* Headline */}
          <div className="space-y-1.5">
            <h2
              id="christmas-promo-modal-title"
              className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight uppercase leading-tight"
            >
              CHRISTMAS SPECIAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-cyan-400">
                IS HERE!
              </span>
            </h2>
            <p className="text-sm sm:text-base font-heading font-bold text-slate-200 tracking-wide">
              Exterior &amp; Interior Both Detailing
            </p>
          </div>

          {/* Exact Pricing Comparison Card */}
          <div className="rounded-2xl bg-slate-950/90 border border-cyan-500/40 p-4 sm:p-5 shadow-inner space-y-3">
            <div className="flex items-center justify-center gap-4 sm:gap-5 flex-nowrap">
              {/* Regular Price */}
              <div className="text-left">
                <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Regular Price
                </span>
                <span className="text-xl sm:text-2xl font-heading font-bold text-slate-400 line-through whitespace-nowrap tabular-nums">
                  $229
                </span>
              </div>

              <div className="h-9 w-px bg-slate-800 shrink-0" />

              {/* Christmas Special Price — strictly single line */}
              <div className="text-left">
                <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  Christmas Special
                </span>
                <span
                  className="text-3xl sm:text-4xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 whitespace-nowrap shrink-0 inline-block tabular-nums leading-none"
                  style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                >
                  $199
                </span>
              </div>
            </div>

            {/* Savings Banner */}
            <div className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-gradient-to-r from-red-950/80 via-red-900/70 to-red-950/80 border border-red-400/50 text-red-100 font-heading font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-sm">
              <Tag className="w-3.5 h-3.5 text-red-300 shrink-0" />
              <span className="whitespace-nowrap">SAVE $30 PER VEHICLE</span>
            </div>
          </div>

          {/* Mobile Convenience Line */}
          <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>100% Mobile Service — We Come to Your Home or Office</span>
          </div>

          {/* CTA & Dismiss Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              id="claim-christmas-popup-btn"
              type="button"
              onClick={handleClaimClick}
              className="w-full py-3.5 sm:py-4 px-5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 border border-red-400/50 text-white font-heading font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-xl shadow-red-950/60 hover:shadow-red-600/35 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span className="whitespace-nowrap">CLAIM CHRISTMAS OFFER</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2 text-center text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              No thanks, continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

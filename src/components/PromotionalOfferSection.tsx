import React from 'react';
import {
  Snowflake,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Tag,
  Car
} from 'lucide-react';
import christmasHeroImg from '../assets/images/christmas_luxury_detailing_1797096325413.jpg';
import { SnowDriftCap, ChristmasStringLights, PineBranchAccent } from './WinterDecorations';

interface PromotionalOfferSectionProps {
  onClaimOffer: () => void;
}

const SECTION_SNOWFLAKES = [
  { left: '5%', size: 'w-2 h-2', delay: '0s', duration: '11s', opacity: 'opacity-35' },
  { left: '14%', size: 'w-1.5 h-1.5', delay: '2.4s', duration: '13s', opacity: 'opacity-25' },
  { left: '27%', size: 'w-2 h-2', delay: '1.1s', duration: '10s', opacity: 'opacity-30' },
  { left: '39%', size: 'w-1.5 h-1.5', delay: '4.2s', duration: '12s', opacity: 'opacity-25' },
  { left: '53%', size: 'w-2 h-2', delay: '0.6s', duration: '11.5s', opacity: 'opacity-35' },
  { left: '66%', size: 'w-1.5 h-1.5', delay: '3.1s', duration: '14s', opacity: 'opacity-25' },
  { left: '79%', size: 'w-2.5 h-2.5', delay: '1.7s', duration: '10.5s', opacity: 'opacity-30' },
  { left: '91%', size: 'w-1.5 h-1.5', delay: '2.9s', duration: '12.5s', opacity: 'opacity-35' },
];

const PACKAGE_HIGHLIGHTS = [
  'Deep Interior Cleaning',
  'Exterior Hand Wash',
  'Tire & Wheel Cleaning',
  'Long-Lasting Shine',
];

export const PromotionalOfferSection: React.FC<PromotionalOfferSectionProps> = ({
  onClaimOffer,
}) => {
  return (
    <section
      id="special-offer"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#030712] overflow-hidden border-y border-cyan-500/25"
      aria-label="Christmas Special Offer"
    >
      {/* Background Lighting & Subtle Snowfall Atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[480px] sm:w-[760px] h-[360px] bg-gradient-to-r from-cyan-600/15 via-blue-600/15 to-red-600/10 rounded-full blur-3xl opacity-75" />
        <div className="absolute bottom-0 right-1/4 w-[360px] h-[260px] bg-red-600/10 rounded-full blur-3xl opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        {SECTION_SNOWFLAKES.map((flake, idx) => (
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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0a1428]/95 via-[#060c1a]/95 to-[#03060d] border border-sky-300/45 shadow-[0_28px_80px_-20px_rgba(6,182,212,0.38)] winter-frost-edge p-5 pt-8 sm:p-8 sm:pt-10 lg:p-11 lg:pt-12 overflow-hidden">
          {/* Top Festive Electric-Blue + Crimson Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 via-cyan-400 to-red-600 opacity-90" />

          {/* Dimensional Snow Drift + Icicles along the upper border */}
          <SnowDriftCap variant="wide" withIcicles className="absolute top-0 inset-x-0 z-20" />

          {/* Twinkling Christmas String Lights below snow rim */}
          <ChristmasStringLights className="absolute top-2.5 sm:top-3 inset-x-0 z-20 opacity-95" />

          {/* Frosted Pine Branches & Crimson Berries on upper corners (desktop/tablet) */}
          <PineBranchAccent position="top-left" className="hidden sm:block absolute top-3 left-2 z-10" />
          <PineBranchAccent position="top-right" className="hidden sm:block absolute top-3 right-2 z-10" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Column: Campaign Copy, Highlights & Pricing */}
            <div className="lg:col-span-7 space-y-5 text-left">
              {/* Top Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600/90 border border-red-400/60 text-white font-heading font-extrabold text-[11px] sm:text-xs uppercase tracking-wider shadow-lg shadow-red-950/60">
                  <Snowflake className="w-3.5 h-3.5 text-white" />
                  <span>CHRISTMAS SPECIAL</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/45 text-cyan-300 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ELITE MOBILE AUTO DETAILING</span>
                </span>
              </div>

              {/* Headline & Subheadline */}
              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight uppercase leading-[1.06]">
                  CHRISTMAS SPECIAL{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.45)]">
                    IS HERE!
                  </span>
                </h2>
                <h3 className="text-lg sm:text-2xl font-heading font-extrabold text-slate-100">
                  Give Your Vehicle the Christmas Shine It Deserves.
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Enjoy our complete Exterior &amp; Interior Detailing package at a special Christmas promotional price.
                </p>
              </div>

              {/* Package Title + Pricing Bar */}
              <div className="rounded-2xl bg-slate-950/85 border border-cyan-500/35 p-4 sm:p-5 shadow-inner space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-800/80">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300/90 font-semibold block">
                      Featured Holiday Package
                    </span>
                    <span className="text-base sm:text-lg font-heading font-extrabold text-white">
                      Exterior &amp; Interior Both Detailing
                    </span>
                  </div>

                  {/* Crossed-out $229 + Single-Line $199 */}
                  <div className="flex items-baseline gap-3 shrink-0 whitespace-nowrap">
                    <span className="text-xl sm:text-2xl font-heading font-bold text-slate-400 line-through whitespace-nowrap tabular-nums">
                      $229
                    </span>
                    <span
                      className="text-4xl sm:text-5xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 drop-shadow-[0_0_22px_rgba(34,211,238,0.5)] whitespace-nowrap shrink-0 inline-block tabular-nums leading-none"
                      style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                    >
                      $199
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-950/90 to-red-900/80 border border-red-400/55 text-red-100 font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-sm">
                    <Tag className="w-3.5 h-3.5 text-red-300 shrink-0" />
                    <span className="whitespace-nowrap">SAVE $30 PER VEHICLE</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs text-cyan-200/90 font-medium">
                    <Car className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>100% Mobile — We Bring Water &amp; Power</span>
                  </span>
                </div>
              </div>

              {/* Exact 4 Package Highlights */}
              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5 sm:gap-3">
                {PACKAGE_HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/75 border border-cyan-500/25 text-xs sm:text-sm text-slate-100 font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Primary CTA Button */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  id="homepage-christmas-claim-btn"
                  type="button"
                  onClick={onClaimOffer}
                  className="w-full sm:w-auto py-4 px-7 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 border border-red-400/50 text-white font-heading font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-xl shadow-red-950/60 hover:shadow-red-500/40 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2.5 group cursor-pointer"
                >
                  <span className="whitespace-nowrap">CLAIM YOUR CHRISTMAS OFFER</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" />
                </button>

                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 justify-center sm:justify-start">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>No upfront payment required to reserve</span>
                </span>
              </div>
            </div>

            {/* Right Column: Flyer Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-cyan-400/40 bg-gradient-to-br from-[#071529] via-[#091e3a] to-[#030712] shadow-2xl shadow-cyan-950/60">
                <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] w-full relative overflow-hidden">
                  <img
                    src={christmasHeroImg}
                    alt="Glossy detailed sports car next to lit Christmas tree in evening snow"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03060d] via-transparent to-[#040914]/40" />

                  {/* Bottom Flyer Badge Overlay */}
                  <div className="absolute inset-x-4 bottom-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-cyan-400/40 p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-red-300 font-bold block">
                        Holiday Special Rate
                      </span>
                      <span className="text-xs sm:text-sm font-heading font-extrabold text-white block truncate">
                        Exterior &amp; Interior Both
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 shrink-0 whitespace-nowrap">
                      <span className="text-sm font-heading font-bold text-slate-400 line-through tabular-nums">
                        $229
                      </span>
                      <span
                        className="text-2xl sm:text-3xl font-heading font-black text-cyan-300 whitespace-nowrap shrink-0 tabular-nums"
                        style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                      >
                        $199
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

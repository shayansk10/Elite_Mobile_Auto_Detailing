import React from 'react';
import {
  Sparkles,
  Percent,
  ArrowRight,
  ShieldCheck,
  Tag,
  Clock,
  Car,
  Zap
} from 'lucide-react';

interface PromotionalOfferSectionProps {
  onClaimOffer: () => void;
}

export const PromotionalOfferSection: React.FC<PromotionalOfferSectionProps> = ({
  onClaimOffer
}) => {
  return (
    <section
      id="special-offer"
      className="relative py-14 sm:py-18 lg:py-22 bg-[#030712] overflow-hidden border-y border-cyan-500/20"
      aria-label="Promotional Special Offer"
    >
      {/* Background Ambience & Glow Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] bg-gradient-to-r from-cyan-600/10 via-sky-600/15 to-blue-600/10 rounded-full blur-3xl opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Promo Card */}
        <div className="relative rounded-3xl bg-gradient-to-b from-slate-900/90 via-[#060b16]/95 to-[#03060c] border border-cyan-500/40 shadow-2xl shadow-cyan-950/70 p-5 sm:p-8 md:p-10 lg:p-12 overflow-hidden">
          
          {/* Subtle Top Glowing Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80" />

          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5 sm:mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/50 text-cyan-300 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>LIMITED-TIME SPECIAL OFFER</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
              <Percent className="w-3.5 h-3.5 text-cyan-400" />
              <span>SAVE $26.00 TODAY</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-750 text-slate-300 text-[11px] sm:text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Limited Weekly Availability</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Column: Marketing Headline & Premium Promotional Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight uppercase flex items-center gap-2 sm:gap-3 flex-wrap">
                  <span>GET</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)]">
                    11% OFF
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-extrabold text-slate-100 mt-1.5 flex items-center gap-2">
                  <span>Exterior & Interior Both Detail</span>
                </h3>
              </div>

              {/* Clean Premium Promotional Content Area (Replaces package checklist) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-cyan-950/30 via-slate-900/60 to-slate-950/80 border border-cyan-500/30 shadow-inner space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>PREMIUM MOBILE DETAILING</span>
                </div>

                <h4 className="text-base sm:text-lg md:text-xl font-heading font-extrabold text-white tracking-tight">
                  One Complete Interior & Exterior Experience
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Give your vehicle the attention it deserves with professional mobile auto detailing. Enjoy a refreshed interior and a beautiful exterior finish without leaving your home or office.
                </p>

                <div className="pt-2 border-t border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <span className="font-heading font-black text-xs sm:text-sm tracking-wider text-cyan-300 uppercase flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-cyan-400 shrink-0" />
                    WE BRING THE DETAILING EXPERIENCE TO YOU.
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold text-xs shrink-0 self-start sm:self-auto shadow-sm">
                    <Zap className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>SAVE $26 ON YOUR APPOINTMENT</span>
                  </span>
                </div>
              </div>

              {/* Trust Guarantee Badges */}
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  100% Satisfaction Guarantee
                </span>
                <span className="flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-slate-500" />
                  Cars, Sedans, Trucks & SUVs
                </span>
              </div>
            </div>

            {/* Right Column: Pricing Breakdown Card & Direct CTA */}
            <div className="lg:col-span-5 w-full">
              <div className="rounded-2xl bg-slate-950/95 border border-cyan-500/40 p-5 sm:p-7 shadow-xl shadow-cyan-950/50 space-y-4">
                
                {/* Regular Price Row */}
                <div className="flex items-center justify-between text-sm text-slate-400 pb-3 border-b border-slate-800/80">
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-slate-500" />
                    <span>Regular Price:</span>
                  </span>
                  <span className="line-through text-slate-400 font-bold text-base sm:text-lg whitespace-nowrap">
                    $229.00
                  </span>
                </div>

                {/* Savings / Discount Row */}
                <div className="flex items-center justify-between text-sm text-cyan-400 pb-3 border-b border-slate-800/80">
                  <span className="font-semibold flex items-center gap-2">
                    <Percent className="w-4 h-4 text-cyan-400" />
                    <span>Special Discount:</span>
                  </span>
                  <span className="font-bold text-base sm:text-lg text-cyan-400 whitespace-nowrap">
                    11% OFF (-$26.00)
                  </span>
                </div>

                {/* Final Promo Price Row - Guaranteed Single-Line Display without Wrapping or Clipping */}
                <div className="pt-1 pb-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 pr-1">
                      <span className="text-white font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider block">
                        YOUR SPECIAL PRICE:
                      </span>
                      <span className="text-[11px] text-cyan-300/90 font-medium block">
                        Complete Exterior & Interior Package
                      </span>
                    </div>

                    {/* Price element with explicit whitespace-nowrap and shrink-0 to prevent digits wrapping onto two lines */}
                    <div className="text-right shrink-0 whitespace-nowrap">
                      <span
                        className="font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-white drop-shadow-[0_0_20px_rgba(6,182,212,0.5)] whitespace-nowrap inline-block text-3xl sm:text-4xl md:text-5xl"
                        style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                      >
                        $203
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-bold w-full text-center">
                    <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="whitespace-nowrap">SAVE $26 ON YOUR APPOINTMENT</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={onClaimOffer}
                  className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span className="whitespace-nowrap">CLAIM MY $203 OFFER</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform shrink-0" />
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  Instant confirmation • No upfront payment required to claim
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

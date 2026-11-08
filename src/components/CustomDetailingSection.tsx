import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  RotateCcw,
  Info,
  Car,
  Layers
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export interface CustomDetailingSectionProps {
  onRequestCustomEstimate: (selectedServices: string[], notesSummary: string) => void;
}

// 8 Interior Deep Cleaning & Car Detailing Services
const INTERIOR_SERVICES = [
  'Deep Carpet & Upholstery Shampoo',
  'Professional Seat Deep Cleaning',
  'Floor Mat Deep Cleaning',
  'Stubborn Interior Stain Removal',
  'Pet Hair Removal',
  'Leather Cleaning & Conditioning',
  'Hard-to-Reach Interior Area Cleaning',
  'Interior Odor Removal & Refresh'
] as const;

// 6 Exterior Deep Cleaning & Car Detailing Services
const EXTERIOR_SERVICES = [
  'Professional Exterior Hand Wash',
  'Bug & Tar Removal',
  'Deep Wheel & Tire Cleaning',
  'Door Jamb Deep Cleaning',
  'Exterior Trim Cleaning',
  'Additional Wax Protection'
] as const;

export const CustomDetailingSection: React.FC<CustomDetailingSectionProps> = ({
  onRequestCustomEstimate
}) => {
  const [selectedInterior, setSelectedInterior] = useState<string[]>([]);
  const [selectedExterior, setSelectedExterior] = useState<string[]>([]);

  const toggleInterior = (service: string) => {
    setSelectedInterior((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const toggleExterior = (service: string) => {
    setSelectedExterior((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const clearAllSelections = () => {
    setSelectedInterior([]);
    setSelectedExterior([]);
  };

  const totalSelectedCount = selectedInterior.length + selectedExterior.length;

  const handleRequestEstimate = () => {
    const allSelected = [...selectedInterior, ...selectedExterior];
    let notesSummary = '';

    if (allSelected.length > 0) {
      const lines: string[] = ['Custom Detailing Request:'];
      if (selectedInterior.length > 0) {
        lines.push(`• Interior Services (${selectedInterior.length}): ${selectedInterior.join(', ')}`);
      }
      if (selectedExterior.length > 0) {
        lines.push(`• Exterior Services (${selectedExterior.length}): ${selectedExterior.join(', ')}`);
      }
      notesSummary = lines.join('\n');
    } else {
      notesSummary = 'Custom Detailing Request: Inquiring about a personalized deep cleaning & custom auto detailing package.';
    }

    onRequestCustomEstimate(allSelected, notesSummary);
  };

  return (
    <div id="custom-detailing" className="mt-14 sm:mt-16 md:mt-20 pt-10 sm:pt-14 border-t border-slate-800/80">
      <ScrollReveal variant="fade-up">
        {/* Main Card Container with Subtle Cyan/Navy Glow */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0a101d] via-[#05080e] to-[#020408] border border-cyan-500/25 hover:border-cyan-500/40 shadow-2xl shadow-cyan-950/30 p-5 sm:p-8 lg:p-10 transition-all duration-300">
          {/* Subtle Top Border Glow */}
          <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 pointer-events-none" />

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Tailored Detailing Packages
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-white tracking-tight">
              DEEP CLEANING & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">CUSTOM AUTO DETAILING</span>
            </h2>

            <p className="text-cyan-300/90 text-sm sm:text-base font-semibold tracking-wide">
              Customized Mobile Car Detailing — Made for Your Vehicle
            </p>

            <div className="text-slate-300 text-xs sm:text-sm leading-relaxed space-y-2 pt-1 text-left sm:text-center">
              <p>
                Looking for more than a standard car detailing package? Elite Mobile Auto Detailing offers customizable interior and exterior deep cleaning services tailored to your vehicle's specific needs.
              </p>
              <p className="text-slate-400">
                Whether you need professional carpet shampooing, upholstery cleaning, stubborn stain removal, pet hair removal, detailed wheel cleaning, or additional exterior treatments, you can choose the services that matter most to you.
              </p>
              <p className="text-slate-400">
                Build your own detailing package by selecting the cleaning services you need. Our team will review your selections and provide a personalized estimate based on your vehicle, requested services, and detailing requirements.
              </p>
              <p className="text-cyan-400 font-medium text-xs sm:text-sm pt-1">
                Professional mobile auto detailing, customized around your vehicle.
              </p>
            </div>
          </div>

          {/* Selections Toolbar / Counter */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-6 mb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-heading font-bold text-white uppercase tracking-wider">
                Select Your Custom Services:
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                {totalSelectedCount} Selected
              </span>
            </div>

            {totalSelectedCount > 0 && (
              <button
                type="button"
                onClick={clearAllSelections}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer py-1 px-2.5 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset selections</span>
              </button>
            )}
          </div>

          {/* Categories Grid: Interior & Exterior */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start mb-8 sm:mb-10">
            
            {/* CATEGORY 1: INTERIOR DEEP CLEANING */}
            <div className="rounded-2xl bg-[#070b13]/80 border border-slate-800/90 p-5 sm:p-6 flex flex-col h-full shadow-inner">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white leading-tight">
                    Interior Deep Cleaning & Interior Car Detailing
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Refresh your vehicle's interior with customized deep cleaning services designed to remove dirt, stains, debris, and unwanted buildup.
                  </p>
                </div>
              </div>

              {/* Selectable Services List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 flex-1">
                {INTERIOR_SERVICES.map((service) => {
                  const isChecked = selectedInterior.includes(service);
                  return (
                    <label
                      key={service}
                      className={`group relative flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-xs font-medium cursor-pointer transition-all duration-200 select-none min-h-[46px] ${
                        isChecked
                          ? 'bg-cyan-950/50 border-cyan-400/60 text-white shadow-sm shadow-cyan-950/40'
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white hover:bg-slate-900/90'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleInterior(service)}
                        className="sr-only"
                        aria-label={service}
                      />
                      <div
                        className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-cyan-500 border-cyan-400 text-black font-bold'
                            : 'border-slate-600 bg-slate-950/80 group-hover:border-cyan-400/60'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="leading-snug">{service}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* CATEGORY 2: EXTERIOR DEEP CLEANING */}
            <div className="rounded-2xl bg-[#070b13]/80 border border-slate-800/90 p-5 sm:p-6 flex flex-col h-full shadow-inner">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white leading-tight">
                    Exterior Deep Cleaning & Exterior Car Detailing
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Enhance your vehicle's exterior appearance with additional cleaning treatments and customized exterior detailing services.
                  </p>
                </div>
              </div>

              {/* Selectable Services List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 flex-1">
                {EXTERIOR_SERVICES.map((service) => {
                  const isChecked = selectedExterior.includes(service);
                  return (
                    <label
                      key={service}
                      className={`group relative flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-xs font-medium cursor-pointer transition-all duration-200 select-none min-h-[46px] ${
                        isChecked
                          ? 'bg-cyan-950/50 border-cyan-400/60 text-white shadow-sm shadow-cyan-950/40'
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white hover:bg-slate-900/90'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleExterior(service)}
                        className="sr-only"
                        aria-label={service}
                      />
                      <div
                        className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-cyan-500 border-cyan-400 text-black font-bold'
                            : 'border-slate-600 bg-slate-950/80 group-hover:border-cyan-400/60'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="leading-snug">{service}</span>
                    </label>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Pricing & Call-to-Action Area */}
          <div className="rounded-2xl bg-gradient-to-r from-slate-950/90 via-[#060c16] to-slate-950/90 border border-cyan-500/20 p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Custom Pricing Callout */}
            <div className="space-y-1.5 text-center md:text-left max-w-xl">
              <div className="flex items-center justify-center md:justify-start gap-2 text-cyan-400">
                <Info className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-heading font-black tracking-wider uppercase">
                  CUSTOM PRICING — PERSONALIZED ESTIMATE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every vehicle has different detailing requirements. Choose the services you need, and Elite Mobile Auto Detailing will provide a personalized estimate based on your selected services and vehicle requirements.
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                No fixed package price is displayed for custom detailing.
              </p>
            </div>

            {/* CTA Button and Supporting Text */}
            <div className="w-full md:w-auto shrink-0 flex flex-col items-center md:items-end">
              <button
                type="button"
                id="request-custom-estimate-btn"
                onClick={handleRequestEstimate}
                className="w-full sm:w-auto py-4 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>REQUEST YOUR CUSTOM ESTIMATE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              <p className="text-[11px] text-slate-400 mt-2 text-center md:text-right max-w-xs">
                Tell us what your vehicle needs, and we'll help you choose the right detailing services.
              </p>
            </div>
          </div>

        </div>
      </ScrollReveal>
    </div>
  );
};

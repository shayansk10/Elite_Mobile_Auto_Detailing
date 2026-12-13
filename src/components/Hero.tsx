import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ArrowRight, ShieldCheck, Sparkles, MapPin, CheckCircle2, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { ScrollReveal } from './ScrollReveal';
import { SnowDriftCap, ChristmasStringLights, WinterHeadingFlake } from './WinterDecorations';

interface HeroProps {
  onBookDetail: () => void;
  onViewServices: () => void;
}

const SESSION_SOUND_PREF_KEY = 'elite_hero_video_sound_pref';

const getInitialSoundPreference = (): 'on' | 'off' => {
  try {
    const saved = sessionStorage.getItem(SESSION_SOUND_PREF_KEY);
    if (saved === 'off') return 'off';
  } catch {
    // Ignore sessionStorage restrictions
  }
  return 'on';
};

const saveSoundPreference = (pref: 'on' | 'off') => {
  try {
    sessionStorage.setItem(SESSION_SOUND_PREF_KEY, pref);
  } catch {
    // Ignore sessionStorage restrictions
  }
};

export const Hero: React.FC<HeroProps> = ({ onBookDetail, onViewServices }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => getInitialSoundPreference() === 'off');
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let cancelled = false;
    const pref = getInitialSoundPreference();

    const startPlayback = async () => {
      videoEl.volume = 0.7;

      if (pref === 'off') {
        videoEl.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(false);
        try {
          await videoEl.play();
        } catch {
          // Ignore browser playback error when muted
        }
        return;
      }

      // Audio ON by default: attempt autoplay with original sound first
      videoEl.muted = false;
      try {
        await videoEl.play();
        if (!cancelled) {
          const actuallyMuted = videoEl.muted || videoEl.volume === 0 || videoEl.paused;
          setIsMuted(actuallyMuted);
          setAutoplayBlocked(actuallyMuted);
        }
      } catch {
        // Browser blocked unmuted autoplay -> start muted and show "TAP TO ENABLE SOUND"
        if (cancelled) return;
        videoEl.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(true);
        try {
          await videoEl.play();
        } catch {
          // Ignore fallback playback rejection
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleEnableSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = false;
    videoEl.volume = 0.7;
    const playAttempt = videoEl.play();
    setIsMuted(false);
    setAutoplayBlocked(false);
    saveSoundPreference('on');
    if (playAttempt !== undefined) {
      playAttempt.catch(() => {
        videoEl.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(true);
        videoEl.play().catch(() => {});
      });
    }
  };

  const handleToggleSound = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const nextMuted = !isMuted;
    // Apply synchronously inside user click/tap so iOS Safari and mobile Chrome allow audio playback
    videoEl.muted = nextMuted;
    if (!nextMuted) {
      videoEl.volume = 0.7;
      videoEl.play().catch(() => {
        videoEl.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(true);
        saveSoundPreference('off');
      });
    }
    setIsMuted(nextMuted);
    setAutoplayBlocked(false);
    saveSoundPreference(nextMuted ? 'off' : 'on');
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#030508]"
    >
      {/* Background radial blue ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <ScrollReveal variant="fade-up" delay={80} className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Small Brand Pill / Trust Marker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-300/35 text-cyan-400 text-xs sm:text-sm font-medium tracking-wide shadow-lg shadow-cyan-950/40 winter-frost-edge">
              <WinterHeadingFlake className="text-sky-200" />
              <span className="text-white font-semibold">ELITE MOBILE AUTO DETAILING</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">We Come To You</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-main-heading"
              className="text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-heading font-black tracking-tight text-white leading-[1.08] sm:leading-[1.05]"
            >
              PREMIUM AUTO DETAILING.
              <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
                WHEREVER YOU PARK.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {BUSINESS_INFO.subheadline}
            </p>

            {/* Value/Trust Line */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-400 pt-1">
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Mobile Service</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Professional Products</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Showroom-Level Attention</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                id="hero-primary-cta"
                onClick={onBookDetail}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-extrabold text-base tracking-wider uppercase shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-5 h-5 text-white" />
                <span>BOOK YOUR DETAIL</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={onViewServices}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-heading font-bold text-base tracking-wider uppercase border border-slate-700/80 hover:border-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>VIEW SERVICES</span>
              </button>
            </div>

            {/* Quick Micro Value Points */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-slate-800/80 text-left">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>On-Site</span>
                </div>
                <div className="text-white text-xs sm:text-sm font-bold mt-1">Driveway or Office</div>
                <div className="text-[11px] text-slate-400">Zero travel needed</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Professional</span>
                </div>
                <div className="text-white text-xs sm:text-sm font-bold mt-1">Showroom Finish</div>
                <div className="text-[11px] text-slate-400">Clean, polished results</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/60">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interior Care</span>
                </div>
                <div className="text-white text-xs sm:text-sm font-bold mt-1">Interior Cleaning</div>
                <div className="text-[11px] text-slate-400">Fresh, spotless interior</div>
              </div>
            </div>

          </ScrollReveal>

          {/* Right Column: Hero Vehicle & Brand Visual with Logo badge */}
          <ScrollReveal variant="fade-scale" delay={180} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Electric blue glow container with winter frost rim & snow drift cap */}
              <div className="relative rounded-2xl overflow-hidden border border-sky-300/35 bg-gradient-to-b from-slate-900 to-black p-2 shadow-2xl shadow-cyan-950/50 winter-frost-edge group">
                <SnowDriftCap
                  variant="card"
                  withIcicles
                  className="absolute top-0 left-0 right-0 z-20"
                />
                <ChristmasStringLights
                  compact
                  className="hidden sm:flex absolute top-2 inset-x-0 z-20 opacity-85"
                />

                {/* Video showcase */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#040a16]">
                  <video
                    ref={videoRef}
                    id="hero-showroom-video"
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    controlsList="nodownload noplaybackrate noremoteplayback"
                    poster="/assets/hero_car_detailing_1790092891302.jpg"
                    onVolumeChange={() => {
                      const videoEl = videoRef.current;
                      if (!videoEl) return;
                      const nowMuted = videoEl.muted || videoEl.volume === 0;
                      setIsMuted(nowMuted);
                      if (!nowMuted) {
                        setAutoplayBlocked(false);
                      }
                    }}
                    aria-label="Elite Mobile Auto Detailing showroom finish showcase video"
                    className="w-full h-full object-cover object-center block pointer-events-none select-none"
                  >
                    <source
                      src="/assets/aistudio/Elite_Commercial_Landscape_25s_ad230262.mp4"
                      type="video/mp4"
                    />
                  </video>

                  {autoplayBlocked && isMuted ? (
                    <button
                      id="hero-video-enable-sound-btn"
                      type="button"
                      onClick={handleEnableSound}
                      aria-label="Tap to enable video sound"
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/85 hover:bg-slate-950 border border-cyan-400/75 hover:border-cyan-300 text-white font-heading font-extrabold text-[11px] sm:text-xs tracking-wider uppercase shadow-[0_0_24px_rgba(34,211,238,0.35)] backdrop-blur-md transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="w-4 h-4 text-cyan-300 shrink-0" />
                      <span>TAP TO ENABLE SOUND</span>
                    </button>
                  ) : (
                    <button
                      id="hero-video-sound-toggle"
                      type="button"
                      onClick={handleToggleSound}
                      aria-pressed={!isMuted}
                      aria-label={isMuted ? 'Turn video sound on' : 'Turn video sound off'}
                      className={`absolute bottom-3 right-3 z-30 inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border text-xs font-heading font-bold tracking-wider uppercase shadow-lg transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap ${
                        isMuted
                          ? 'bg-black/80 hover:bg-black/95 border-cyan-400/55 hover:border-cyan-300 text-white shadow-cyan-950/50'
                          : 'bg-cyan-950/85 hover:bg-cyan-900/90 border-cyan-300/75 text-cyan-200 shadow-cyan-500/25'
                      }`}
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-4 h-4 text-slate-300 shrink-0" />
                          <span>Sound Off</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-cyan-300 shrink-0" />
                          <span>Sound On</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Subtle bottom glow reflection line */}
                <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-1 opacity-70" />
              </div>

            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

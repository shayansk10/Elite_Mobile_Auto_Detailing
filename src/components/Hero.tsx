import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, ArrowRight, ShieldCheck, Sparkles, MapPin, CheckCircle2, Volume2, VolumeX, Play, Loader2, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { ScrollReveal } from './ScrollReveal';
import showroomVideo from '../assets/videos/Elite_Commercial_Landscape_25s_ad230262.mp4';

const FALLBACK_VIDEO_URL = '/assets/aistudio/Elite_Commercial_Landscape_25s_ad230262.mp4';
const HERO_POSTER_URL = '/assets/hero_car_detailing_1790092891302.jpg';

interface HeroProps {
  onBookDetail: () => void;
  onViewServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookDetail, onViewServices }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const retryCountRef = useRef<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasPlaybackError, setHasPlaybackError] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  const attemptPlayback = useCallback(async (forceMuted = true) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (forceMuted) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      videoEl.setAttribute('muted', '');
    }

    try {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      setAutoplayBlocked(false);
      setHasPlaybackError(false);
      if (videoEl.readyState >= 2) {
        setIsLoading(false);
      }
    } catch (err) {
      const errorName = err instanceof DOMException ? err.name : '';
      if (errorName === 'NotAllowedError') {
        setAutoplayBlocked(true);
        setIsLoading(false);
      }
      // AbortError is expected when browser resets/re-evaluates source loading;
      // media events (canplay/loadeddata) will re-trigger playback automatically.
    }
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Enforce muted + inline attributes at DOM level for strict mobile/Safari autoplay
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.setAttribute('muted', '');
    videoEl.playsInline = true;
    videoEl.setAttribute('playsinline', '');
    videoEl.setAttribute('webkit-playsinline', 'true');
    videoEl.volume = 0.7;

    let cancelled = false;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;

    // Defer starting the 9.9MB video download until after first paint so
    // initial page rendering never blocks or spikes memory in Instagram's in-app browser.
    const startWhenReady = () => {
      if (cancelled || !videoEl) return;
      if (videoEl.readyState >= 3 && !videoEl.paused) {
        setIsLoading(false);
        return;
      }
      if (videoEl.preload === 'none') {
        videoEl.preload = 'metadata';
      }
      void attemptPlayback(true);
    };

    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(() => {
        startTimer = setTimeout(startWhenReady, 150);
      });
    } else {
      startTimer = setTimeout(startWhenReady, 200);
    }

    // Resume playback when video enters viewport (handles mobile below-the-fold ScrollReveal)
    let observer: IntersectionObserver | null = null;
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && videoEl.paused && !hasPlaybackError) {
            void attemptPlayback(videoEl.muted);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(videoEl);
    }

    const handleVisibilityChange = () => {
      if (!document.hidden && videoEl.paused && !hasPlaybackError) {
        void attemptPlayback(videoEl.muted);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      if (rafId !== null && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId);
      }
      if (startTimer) clearTimeout(startTimer);
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [attemptPlayback, hasPlaybackError]);

  const handleToggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const nextMuted = !isMuted;
    // Apply synchronously inside user click/tap so desktop and mobile browsers allow audio
    videoEl.muted = nextMuted;
    if (nextMuted) {
      videoEl.setAttribute('muted', '');
    } else {
      videoEl.removeAttribute('muted');
      videoEl.volume = 0.7;
    }

    setIsMuted(nextMuted);

    // Only invoke play() if paused so toggling audio never interrupts active playback
    if (videoEl.paused) {
      const playAttempt = videoEl.play();
      if (playAttempt !== undefined) {
        playAttempt.catch(() => {
          if (!nextMuted) {
            videoEl.muted = true;
            videoEl.setAttribute('muted', '');
            setIsMuted(true);
          }
        });
      }
    }
  };

  const handleManualPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    setHasPlaybackError(false);
    setAutoplayBlocked(false);
    setIsLoading(true);
    if (videoEl.error) {
      videoEl.load();
    }
    void attemptPlayback(isMuted);
  };

  const handleMediaError = () => {
    const videoEl = videoRef.current;
    if (videoEl && retryCountRef.current < 1) {
      retryCountRef.current += 1;
      videoEl.load();
      void attemptPlayback(true);
      return;
    }
    setIsLoading(false);
    setHasPlaybackError(true);
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#030508]"
    >
      {/* Background radial blue ambient gradients (lighter blur on mobile to reduce GPU memory) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[900px] h-[420px] sm:h-[500px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/10 to-transparent rounded-full blur-3xl sm:blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-cyan-500/10 rounded-full blur-3xl sm:blur-[110px] pointer-events-none" />
      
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-medium tracking-wide shadow-lg shadow-cyan-950/40">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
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
              
              {/* Electric blue glow container */}
              <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-gradient-to-b from-slate-900 to-black p-2 shadow-2xl shadow-cyan-950/50 group">

                {/* Video showcase */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#040a16]">
                  <video
                    ref={videoRef}
                    id="hero-showroom-video"
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    controlsList="nodownload noplaybackrate noremoteplayback"
                    poster={HERO_POSTER_URL}
                    onLoadedData={() => {
                      const videoEl = videoRef.current;
                      if (videoEl && videoEl.paused) {
                        void attemptPlayback(videoEl.muted);
                      }
                    }}
                    onCanPlay={() => {
                      const videoEl = videoRef.current;
                      if (!videoEl) return;
                      setIsLoading(false);
                      if (videoEl.paused) {
                        void attemptPlayback(videoEl.muted);
                      }
                    }}
                    onPlaying={() => {
                      setIsLoading(false);
                      setHasPlaybackError(false);
                      setAutoplayBlocked(false);
                    }}
                    onWaiting={() => {
                      const videoEl = videoRef.current;
                      if (videoEl && !videoEl.paused && videoEl.readyState < 3) {
                        setIsLoading(true);
                      }
                    }}
                    onTimeUpdate={() => {
                      const videoEl = videoRef.current;
                      if (isLoading && videoEl && videoEl.currentTime > 0) {
                        setIsLoading(false);
                      }
                    }}
                    onVolumeChange={() => {
                      const videoEl = videoRef.current;
                      if (!videoEl) return;
                      setIsMuted(videoEl.muted || videoEl.volume === 0);
                    }}
                    onError={handleMediaError}
                    aria-label="Elite Mobile Auto Detailing showroom finish showcase video"
                    className="w-full h-full object-cover object-center block pointer-events-none select-none"
                  >
                    <source src={showroomVideo} type="video/mp4" />
                    <source
                      src={FALLBACK_VIDEO_URL}
                      type="video/mp4"
                      onError={handleMediaError}
                    />
                  </video>

                  {/* Subtle loading indicator while initial frames buffer */}
                  {isLoading && !hasPlaybackError && !autoplayBlocked && (
                    <div
                      id="hero-video-loading"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/25"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-cyan-500/35 text-cyan-200 text-[10px] font-heading font-semibold tracking-wider uppercase backdrop-blur-sm">
                        <Loader2 className="w-3 h-3 animate-spin text-cyan-400" />
                        <span>Loading</span>
                      </span>
                    </div>
                  )}

                  {/* Fallback play trigger if a strict browser blocks muted autoplay */}
                  {autoplayBlocked && !hasPlaybackError && (
                    <button
                      id="hero-video-play-fallback"
                      type="button"
                      onClick={handleManualPlay}
                      aria-label="Play showroom showcase video"
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-cyan-400/70 text-cyan-300 text-xs font-heading font-bold tracking-wider uppercase shadow-lg backdrop-blur-md">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Play Video</span>
                      </span>
                    </button>
                  )}

                  {/* Graceful error state with retry if media fails to load */}
                  {hasPlaybackError && (
                    <div
                      id="hero-video-error-fallback"
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-[2px]"
                    >
                      <button
                        type="button"
                        onClick={handleManualPlay}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-cyan-400/70 text-slate-200 hover:text-white text-xs font-heading font-bold tracking-wider uppercase shadow-lg cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Retry Video</span>
                      </button>
                    </div>
                  )}

                  {/* Compact Bottom-Right Sound Toggle (leaves all video text unobstructed) */}
                  <button
                    id="hero-video-sound-toggle"
                    type="button"
                    onClick={handleToggleSound}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? 'Turn video sound on' : 'Turn video sound off'}
                    className={`absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 z-30 inline-flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md border text-[10px] font-heading font-bold tracking-wider uppercase shadow-md transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap before:content-[''] before:absolute before:-inset-2 ${
                      isMuted
                        ? 'bg-black/80 hover:bg-black/95 border-cyan-500/50 hover:border-cyan-400 text-slate-200 hover:text-white shadow-black/60'
                        : 'bg-black/85 hover:bg-black/95 border-cyan-400/80 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                    }`}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-3 h-3 text-cyan-400/80 shrink-0" />
                        <span>SOUND OFF</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3 h-3 text-cyan-300 shrink-0" />
                        <span>SOUND ON</span>
                      </>
                    )}
                  </button>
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

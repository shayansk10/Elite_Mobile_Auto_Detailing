import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageSquare, Calendar, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { NavbarHeavySnow } from './WinterDecorations';

interface NavbarProps {
  onOpenBooking: (prefillPackage?: string) => void;
  onNavigateHome?: (sectionHref?: string) => void;
  currentPage?: 'home' | 'privacy' | 'terms';
  onMobileMenuOpenChange?: (isOpen: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onNavigateHome,
  currentPage = 'home',
  onMobileMenuOpenChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const mobileMenuOpenRef = useRef(false);

  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    onMobileMenuOpenChange?.(mobileMenuOpen);
  }, [mobileMenuOpen, onMobileMenuOpenChange]);

  useEffect(() => {
    const handleScroll = () => {
      // Ignore synthetic scrollY=0 reports while body is position:fixed for mobile menu lock
      if (mobileMenuOpenRef.current) return;
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background page scroll while mobile navigation menu is open (iOS Safari, Android & desktop safe)
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const savedScrollY = window.scrollY || window.pageYOffset || html.scrollTop || 0;

    // Preserve original inline styles so cleanup restores exact prior state
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overscrollBehavior = 'none';

    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const menuEl = menuContentRef.current;
      const target = e.target as Node | null;

      // Block all touch scrolling outside the drawer panel (e.g. backdrop or header)
      if (!menuEl || !target || !menuEl.contains(target)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // Only allow scrolling inside the menu if its content actually overflows available height
      const canMenuScroll = menuEl.scrollHeight > menuEl.clientHeight;
      if (!canMenuScroll) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // Prevent iOS Safari rubber-band scroll chaining at top/bottom bounds of the menu
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const isSwipingDown = currentY > touchStartY;
      const isSwipingUp = currentY < touchStartY;
      const atTop = menuEl.scrollTop <= 0;
      const atBottom = menuEl.scrollTop + menuEl.clientHeight >= menuEl.scrollHeight - 1;

      if ((atTop && isSwipingDown) || (atBottom && isSwipingUp)) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      // Auto-close mobile drawer if viewport expands to desktop (lg >= 1024px)
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);

      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.overscrollBehavior = prevBodyOverscroll;

      // Disable smooth-scroll briefly so restoring the exact scroll position is instant without jumping
      const prevScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollY);
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [mobileMenuOpen]);

  // Requested navbar links: Home, Services, Why Elite, Before & After, Reviews, FAQ, Contact
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Why Elite', href: '#why-elite' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const wasMobileOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    if (currentPage !== 'home' && onNavigateHome) {
      onNavigateHome(href);
      return;
    }

    const scrollToTarget = () => {
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    if (wasMobileOpen) {
      // Wait for React commit & scroll-lock cleanup before scrolling to the target section
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTarget);
      });
    } else {
      scrollToTarget();
    }
  };

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden ${
          isScrolled
            ? 'bg-[#030508]/95 backdrop-blur-md border-b border-cyan-500/20 pt-5 pb-2.5 shadow-2xl shadow-cyan-950/20'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent pt-6 pb-3.5'
        }`}
      >
        {/* Heavy Dimensional Snow Accumulation & Icicles along top navbar edge */}
        <NavbarHeavySnow />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="flex items-center justify-between">
            {/* Left: Text-only Brand Branding (NO logo image as requested) */}
            <a
              id="brand-logo-link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#');
              }}
              className="flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg py-1 select-none"
            >
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-heading text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  ELITE
                </span>
                <span className="text-cyan-400 font-heading text-sm sm:text-base font-extrabold tracking-wider uppercase">
                  MOBILE
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.26em] text-slate-300 uppercase leading-tight mt-0.5">
                AUTO DETAILING
              </span>
            </a>

            {/* Desktop Navigation Links (Properly aligned with removed items) */}
            <nav id="desktop-navigation" className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-200 rounded-md hover:bg-white/5"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Side CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                id="header-phone-cta"
                href={BUSINESS_INFO.smsLink}
                className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-300 hover:text-cyan-400 px-3 py-2 rounded-lg border border-slate-800 hover:border-cyan-500/40 bg-slate-900/60 transition-all duration-200"
                title={`Text Elite Mobile Auto Detailing at ${BUSINESS_INFO.displayPhone}`}
                aria-label={`Text us at ${BUSINESS_INFO.displayPhone}`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>{BUSINESS_INFO.displayPhone}</span>
              </a>

              <button
                id="header-book-now-button"
                onClick={() => onOpenBooking()}
                className="relative group overflow-hidden px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-heading font-bold text-sm tracking-wider uppercase shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  BOOK NOW
                </span>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700" />
              </button>
            </div>

            {/* Mobile Actions: Hamburger Menu */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-200 hover:text-cyan-400 bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-lg transition-colors cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-backdrop"
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden transition-opacity touch-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            ref={menuContentRef}
            id="mobile-menu-content"
            className="fixed top-16 right-0 bottom-0 w-[85vw] max-w-xs bg-[#06090e] border-l border-cyan-500/20 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto overscroll-contain touch-pan-y"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Mobile Drawer Text Brand Header (No logo image) */}
              <div className="pb-5 border-b border-slate-800">
                <div className="flex items-baseline gap-1.5 leading-none">
                  <span className="font-heading font-black text-xl text-white">ELITE</span>
                  <span className="font-heading font-bold text-sm text-cyan-400">MOBILE</span>
                </div>
                <div className="text-[10px] text-slate-400 font-medium tracking-[0.2em] uppercase mt-1">
                  Auto Detailing
                </div>
              </div>

              {/* Navigation Links */}
              <div className="py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    id={`mobile-nav-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Drawer Bottom CTAs */}
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <button
                id="mobile-drawer-book-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-heading font-bold text-sm tracking-wider uppercase shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                BOOK YOUR DETAIL
              </button>

              <div>
                <a
                  id="mobile-drawer-text-btn"
                  href="sms:+18322840769"
                  className="w-full py-2.5 px-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:text-cyan-400 flex items-center justify-center gap-1.5 text-xs font-semibold"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  TEXT US
                </a>
              </div>

              <div className="text-[11px] text-center text-slate-500">
                {BUSINESS_INFO.displayPhone} • {BUSINESS_INFO.trustLine}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

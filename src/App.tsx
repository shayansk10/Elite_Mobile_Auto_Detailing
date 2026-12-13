/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyEliteSection } from './components/WhyEliteSection';
import { HowItWorks } from './components/HowItWorks';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { FloatingTextButton } from './components/FloatingTextButton';
import { ServiceDetailModal } from './components/Modals';
import { BookingModal } from './components/BookingModal';
import { PromoOfferModal } from './components/PromoOfferModal';
import { PromotionalOfferSection } from './components/PromotionalOfferSection';
import { FloatingPromoButton } from './components/FloatingPromoButton';
import { ZipAvailabilityModal } from './components/ZipAvailabilityModal';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { ServiceItem } from './types';
import { useFooterInView } from './hooks/useFooterInView';
import { CHRISTMAS_PROMO_NOTE } from './utils/notesHelper';
import { WinterSnowfall } from './components/WinterSnowfall';

const IS_PROMO_ACTIVE = true;

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms'>('home');
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPrefillService, setBookingPrefillService] = useState<string | undefined>(undefined);
  const [bookingPrefillNotes, setBookingPrefillNotes] = useState<string | undefined>(undefined);
  const [isBookingChristmasPromo, setIsBookingChristmasPromo] = useState(false);
  const [isZipModalOpen, setIsZipModalOpen] = useState(false);
  const [confirmedZipCode, setConfirmedZipCode] = useState<string>('');
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isFooterVisible = useFooterInView('site-footer');
  const isAnyModalOpen =
    isBookingModalOpen ||
    isPromoModalOpen ||
    isZipModalOpen ||
    selectedServiceModal !== null;
  const shouldHideFloatingButtons = isFooterVisible || isMobileMenuOpen || isAnyModalOpen;

  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      if (hash.includes('privacy') || path === '/privacy-policy') {
        setCurrentPage('privacy');
        document.title = 'Privacy Policy | Elite Mobile Auto Detailing';
      } else if (hash.includes('terms') || path === '/terms-conditions') {
        setCurrentPage('terms');
        document.title = 'Terms & Conditions | Elite Mobile Auto Detailing';
      } else {
        setCurrentPage('home');
        document.title = 'Elite Mobile Auto Detailing | Professional Car & Mobile Auto Detailing';
      }
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const navigateTo = (page: 'home' | 'privacy' | 'terms', sectionHref?: string) => {
    setCurrentPage(page);
    if (page === 'privacy') {
      document.title = 'Privacy Policy | Elite Mobile Auto Detailing';
      window.history.pushState({}, '', '#privacy-policy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'terms') {
      document.title = 'Terms & Conditions | Elite Mobile Auto Detailing';
      window.history.pushState({}, '', '#terms-conditions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.title = 'Elite Mobile Auto Detailing | Professional Car & Mobile Auto Detailing';
      window.history.pushState({}, '', '#');
      if (sectionHref && sectionHref !== '#') {
        setTimeout(() => {
          const el = document.querySelector(sectionHref);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const openBookingModal = (
    serviceOrPackageName?: string,
    notes?: string,
    christmasPromo = false
  ) => {
    setBookingPrefillService(serviceOrPackageName);
    setBookingPrefillNotes(notes);
    setIsBookingChristmasPromo(christmasPromo);
    setIsBookingModalOpen(true);
  };

  const openChristmasClaimForm = () => {
    openBookingModal('Exterior & Interior Both', CHRISTMAS_PROMO_NOTE, true);
  };

  const handleZipAvailabilityConfirmed = (zip: string) => {
    setConfirmedZipCode(zip);
    if (currentPage !== 'home') {
      navigateTo('home', '#contact');
      return;
    }
    // Smoothly scroll to the existing Contact / Free Estimate form
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const scrollToServices = () => {
    if (currentPage !== 'home') {
      navigateTo('home', '#services');
      return;
    }
    const servicesEl = document.querySelector('#services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black w-full max-w-full overflow-x-hidden relative">
      {/* Global Continuous Winter Snowfall Layer (non-interactive) */}
      <WinterSnowfall />

      {/* Top Floating Navbar */}
      <Navbar
        onOpenBooking={openBookingModal}
        onNavigateHome={(sectionHref) => navigateTo('home', sectionHref)}
        currentPage={currentPage}
        onMobileMenuOpenChange={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {currentPage === 'home' && (
          <>
            {/* Hero Section */}
            <Hero
              onBookDetail={() => openBookingModal()}
              onViewServices={scrollToServices}
            />

            {/* Services Section */}
            <ServicesSection
              onSelectServiceForBooking={(serviceName, notes) => openBookingModal(serviceName, notes)}
              onOpenServiceModal={(service) => setSelectedServiceModal(service)}
            />

            {/* Why Elite / Standard Section */}
            <WhyEliteSection
              onOpenBooking={() => openBookingModal()}
              onCheckAvailability={() => setIsZipModalOpen(true)}
            />

            {/* How It Works (3-Step Timeline) */}
            <HowItWorks onStartBooking={() => openBookingModal()} />

            {/* High-Impact Before & After Section (Interactive Slider) */}
            <BeforeAfterSection onOpenBooking={(finishTitle) => openBookingModal(finishTitle)} />

            {/* Dedicated Christmas Special Offer Section ($199 Exterior & Interior Both) */}
            {IS_PROMO_ACTIVE && (
              <PromotionalOfferSection onClaimOffer={openChristmasClaimForm} />
            )}

            {/* Client Reviews Section */}
            <ReviewsSection onOpenBooking={() => openBookingModal()} />

            {/* Service Area & Local SEO Section with Interactive ZIP/City Checker */}
            <ServiceAreaSection />

            {/* About Elite Mobile Auto Detailing */}
            <AboutSection />

            {/* Booking / Contact Form Section */}
            <BookingSection
              prefillServiceOrPackage={bookingPrefillService}
              prefillZipCode={confirmedZipCode}
              prefillNotes={bookingPrefillNotes}
              onClearPrefill={() => {
                setBookingPrefillService(undefined);
                setBookingPrefillNotes(undefined);
              }}
            />

            {/* SEO-Friendly FAQ Accordion */}
            <FaqSection />
          </>
        )}

        {currentPage === 'privacy' && (
          <PrivacyPolicyPage
            onNavigateHome={() => navigateTo('home')}
            onOpenBooking={() => openBookingModal()}
          />
        )}

        {currentPage === 'terms' && (
          <TermsConditionsPage
            onNavigateHome={() => navigateTo('home')}
            onOpenBooking={() => openBookingModal()}
          />
        )}
      </main>

      {/* Site Footer */}
      <Footer
        onOpenBooking={(serviceName) => openBookingModal(serviceName)}
        onOpenPrivacyPolicy={() => navigateTo('privacy')}
        onOpenTermsConditions={() => navigateTo('terms')}
      />

      {/* Mobile Bottom Quick Action Bar */}
      <MobileStickyBar onOpenBooking={() => openBookingModal()} />

      {/* Global Floating TEXT US Button */}
      <FloatingTextButton isHidden={shouldHideFloatingButtons} />

      {/* Global Floating Christmas Special Shortcut Button */}
      {IS_PROMO_ACTIVE && (
        <FloatingPromoButton
          onClaimOffer={() => setIsPromoModalOpen(true)}
          isHidden={shouldHideFloatingButtons}
        />
      )}

      {/* Premium Booking & Estimate Popup Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setBookingPrefillNotes(undefined);
          setIsBookingChristmasPromo(false);
        }}
        prefillService={bookingPrefillService}
        prefillNotes={bookingPrefillNotes}
        isChristmasPromo={isBookingChristmasPromo}
      />

      {/* ZIP Code Availability Modal for Fully Mobile Rig */}
      <ZipAvailabilityModal
        isOpen={isZipModalOpen}
        onClose={() => setIsZipModalOpen(false)}
        onAvailabilityConfirmed={handleZipAvailabilityConfirmed}
      />

      {/* Service Detail Inspection Modal */}
      <ServiceDetailModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onBookThisService={(serviceName) => {
          setSelectedServiceModal(null);
          openBookingModal(serviceName);
        }}
      />

      {/* Christmas Special Promotional Popup */}
      {IS_PROMO_ACTIVE && (
        <PromoOfferModal
          enabled={IS_PROMO_ACTIVE}
          isOpenControlled={isPromoModalOpen}
          onCloseControlled={() => setIsPromoModalOpen(false)}
          onClaimOffer={openChristmasClaimForm}
        />
      )}

    </div>
  );
}

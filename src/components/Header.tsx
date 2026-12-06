import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Calendar, Menu, X, MessageCircle, Moon, Sun, ShieldCheck, Instagram } from 'lucide-react';
import { ASTROLOGER_PROFILE } from '../data/astrologyData';

interface HeaderProps {
  onOpenWhatsApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenWhatsApp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'National Honors', href: '#awards' },
    { name: 'Services', href: '#services' },
    { name: 'Free Tools', href: '#tools' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Insights', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top emergency announcement bar (desktop/tablet) */}
      <div id="top-announcement-bar" className="bg-gradient-to-r from-[#1E1738] via-[#2A1D4E] to-[#1E1738] text-xs py-2 px-4 border-b border-[#D4AF37]/20 text-[#E5D7B7] hidden sm:block">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-[#D4AF37]/20 text-[#FFDF78] border border-[#D4AF37]/40">
              ⚡ TODAY'S MUHURAT
            </span>
            <span className="text-[#CBBCA0]">
              Abhijit Muhurat: 11:58 AM – 12:46 PM | Auspicious for Consultations
            </span>
          </div>

          <div className="flex items-center space-x-4 sm:space-x-6">
            <a 
              href={ASTROLOGER_PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="header-top-instagram-link"
              className="flex items-center space-x-1.5 text-[#F3EFE6] hover:text-[#FF6B9D] transition-colors"
              title="Follow Pt. Sagar Bhargava on Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FF6B9D]" />
              <span className="hidden md:inline">{ASTROLOGER_PROFILE.instagramHandle}</span>
            </a>
            <a 
              href={`tel:${ASTROLOGER_PROFILE.phone}`}
              id="header-phone-link"
              className="flex items-center space-x-1.5 text-[#F3EFE6] hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Direct: {ASTROLOGER_PROFILE.phone}</span>
            </a>
            <div className="hidden lg:flex items-center space-x-1 text-[#CBBCA0]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Confidential Vedic Consultations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        id="main-navbar"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0E0A1E]/92 backdrop-blur-xl shadow-2xl border-b border-[#D4AF37]/20 py-2.5 sm:py-3'
            : 'bg-[#0B0914]/85 backdrop-blur-md border-b border-[#D4AF37]/10 py-2.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Logo / Brand Name */}
          <a href="#hero" id="brand-logo-link" className="flex items-center space-x-2.5 sm:space-x-3 group min-w-0">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#AA820A] to-[#604906] p-[1.5px] shadow-lg flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full bg-[#0B0914] flex items-center justify-center overflow-hidden">
                <span className="text-[#D4AF37] font-serif font-bold text-base sm:text-lg tracking-wider">ॐ</span>
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-sm sm:text-xl text-[#F3EFE6] tracking-wide group-hover:text-[#D4AF37] transition-colors truncate">
                <span className="sm:hidden">Pt. Sagar Bhargava</span>
                <span className="hidden sm:inline">{ASTROLOGER_PROFILE.name}</span>
              </span>
              <span className="text-[10px] sm:text-xs text-[#D4AF37] tracking-wider sm:tracking-widest uppercase font-medium truncate">
                <span className="sm:hidden">Astro Love Guru • Vedic Jyotish</span>
                <span className="hidden sm:inline">Vedic Astrologer & Vastu Acharya</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#DCD4C4] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action CTAs (Tablet & Desktop) */}
          <div className="hidden md:flex items-center space-x-2.5 shrink-0">
            <a
              href={ASTROLOGER_PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="header-instagram-btn"
              className="px-3 py-2 rounded-xl text-sm font-medium text-[#FF80AB] bg-[#E1306C]/10 hover:bg-[#E1306C]/20 border border-[#E1306C]/30 transition-all flex items-center space-x-1.5 cursor-pointer"
              title="Follow on Instagram"
            >
              <Instagram className="w-4 h-4 text-[#FF80AB]" />
              <span className="hidden xl:inline">Instagram</span>
            </a>

            <button
              onClick={onOpenWhatsApp}
              id="header-whatsapp-btn"
              className="px-3.5 py-2 rounded-xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md hover:shadow-emerald-500/30 transition-all flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>WhatsApp Chat</span>
            </button>

            <a
              href={`tel:${ASTROLOGER_PROFILE.phone}`}
              id="header-call-btn"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#0B0914] bg-gradient-to-r from-[#FDE08B] via-[#D4AF37] to-[#B38E1B] hover:from-[#FFF1B8] hover:to-[#C69C20] shadow-md hover:shadow-[#D4AF37]/30 transition-all transform hover:-translate-y-0.5 flex items-center space-x-1.5 cursor-pointer font-sans-ui whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#0B0914]" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Compact Actions (Clean, Airy, 44px+ Touch Targets) */}
          <div className="flex items-center space-x-2 lg:hidden shrink-0">
            <a
              href={ASTROLOGER_PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-header-instagram-btn"
              className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center rounded-xl bg-[#E1306C]/15 text-[#FF80AB] border border-[#E1306C]/30 soft-press"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href={`tel:${ASTROLOGER_PROFILE.phone}`}
              id="mobile-header-call-btn"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#FFDF78] border border-[#D4AF37]/30 soft-press"
              aria-label="Direct Phone Call"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#1C1433] text-[#FFDF78] border border-[#D4AF37]/35 focus:outline-none soft-press"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Soft Overlay & Navigation Sheet */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end sm:justify-start"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Frosted Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Soft Rounded Sheet Panel */}
          <div className="relative z-10 bg-[#110C22]/98 border-t sm:border-b sm:border-t-0 border-[#D4AF37]/30 rounded-t-3xl sm:rounded-none px-5 pt-3 pb-safe max-h-[86dvh] overflow-y-auto shadow-2xl animate-sheet-up">
            {/* Drag Handle on Phones */}
            <div className="w-10 h-1.5 rounded-full bg-[#D4AF37]/35 mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D4AF37]/15">
              <div>
                <div className="font-heading text-base font-bold text-[#F3EFE6]">
                  {ASTROLOGER_PROFILE.name}
                </div>
                <div className="text-[11px] text-[#D4AF37]">
                  100% Confidential Vedic Consultations
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/5 text-[#CBBCA0] hover:text-white soft-press"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Clean 2-Column Touch Grid of Section Links */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#F3EFE6] bg-[#1A1233]/80 hover:bg-[#D4AF37]/15 hover:text-[#FFDF78] border border-[#D4AF37]/15 flex items-center justify-between soft-press"
                >
                  <span className="truncate">{link.name}</span>
                </a>
              ))}
            </div>

            {/* Direct Soft Action Buttons */}
            <div className="pt-3 border-t border-[#D4AF37]/15 flex flex-col space-y-2.5 pb-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsApp();
                }}
                id="mobile-drawer-whatsapp-btn"
                className="w-full min-h-[48px] py-3 rounded-2xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg flex items-center justify-center space-x-2 soft-press"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Chat on WhatsApp</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${ASTROLOGER_PROFILE.phone}`}
                  className="min-h-[48px] py-3 px-3 rounded-2xl font-bold text-xs sm:text-sm text-center text-[#0B0914] bg-gradient-to-r from-[#FDE08B] via-[#D4AF37] to-[#B38E1B] shadow-lg flex items-center justify-center space-x-1.5 soft-press"
                >
                  <Phone className="w-4 h-4 text-[#0B0914] shrink-0" />
                  <span className="truncate">Call Now</span>
                </a>

                <a
                  href={ASTROLOGER_PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] py-3 px-3 rounded-2xl font-semibold text-xs sm:text-sm text-center text-[#FF80AB] bg-[#E1306C]/15 border border-[#E1306C]/35 flex items-center justify-center space-x-1.5 soft-press"
                >
                  <Instagram className="w-4 h-4 text-[#FF80AB] shrink-0" />
                  <span className="truncate">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

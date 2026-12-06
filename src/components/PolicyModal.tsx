import React from 'react';
import { X, ShieldCheck, Lock, Award, FileText } from 'lucide-react';
import { ASTROLOGER_PROFILE } from '../data/astrologyData';

interface PolicyModalProps {
  policyName: string | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyName, onClose }) => {
  if (!policyName) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#120D24] border-t sm:border border-[#D4AF37]/40 rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-5 sm:p-8 pb-safe relative shadow-2xl max-h-[85dvh] overflow-y-auto animate-sheet-up"
      >
        <div className="w-10 h-1.5 rounded-full bg-[#D4AF37]/35 mx-auto mb-3 sm:hidden" />
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A89C86] hover:text-[#F3EFE6] rounded-full hover:bg-white/10 soft-press"
          aria-label="Close policy dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-5 sm:mb-6 pr-10">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F3EFE6]">{policyName}</h3>
            <p className="text-xs text-[#D4AF37]">{ASTROLOGER_PROFILE.name} Consultation Protocols</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-[#D8CCA8] leading-relaxed">
          {policyName === 'Privacy Policy' && (
            <>
              <p><strong>1. Non-Disclosure & Confidentiality:</strong> All birth details (Date, Time, Place of Birth), family history, financial concerns, and personal questions shared with {ASTROLOGER_PROFILE.name} are protected under strict spiritual and professional non-disclosure.</p>
              <p><strong>2. Zero Data Commercialization:</strong> We never sell, rent, or trade client phone numbers, emails, or Kundli records to third-party marketing services or advertising networks.</p>
              <p><strong>3. Secure Archival:</strong> Kundli charts generated for consultations are stored on encrypted offline storage purely for follow-up reference during your sessions.</p>
            </>
          )}

          {policyName === 'Terms of Service' && (
            <>
              <p><strong>1. Appointment Scheduling:</strong> Consultation slots are reserved upon receipt of confirmed birth data. Rescheduling is available up to 4 hours prior to the session.</p>
              <p><strong>2. Mode of Delivery:</strong> Consultations are conducted via direct telephonic phone call, detailed written Kundli report, or in-person at our office in Pune, Maharashtra.</p>
              <p><strong>3. Remedy Deliverables:</strong> Prescribed mantras, yantras, or gemstone recommendations are provided in a written summary post-consultation.</p>
            </>
          )}

          {policyName === 'Consultation Ethics' && (
            <>
              <p><strong>1. Anti-Superstition & Fear-Free:</strong> {ASTROLOGER_PROFILE.name} strictly adheres to authentic Vedic philosophy. We do not exploit fear or impose exorbitant ritual fees.</p>
              <p><strong>2. Free Will Empowerment:</strong> Astrology illuminates karmic tendencies (Prarabdha Karma), while Purushartha (conscious human effort and dharmic action) remains paramount.</p>
              <p><strong>3. Certified Gemstones:</strong> We only recommend 100% natural, untreated, lab-certified Jyotish gemstones set according to traditional Vedic muhurats.</p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-2xl sm:rounded-xl text-sm sm:text-xs font-bold text-[#0B0914] bg-gradient-to-r from-[#FDE08B] via-[#D4AF37] to-[#B38E1B] soft-press"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

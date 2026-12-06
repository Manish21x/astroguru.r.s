import React from 'react';
import { X, Calendar, Clock, User, Sparkles, Tag, ArrowLeft, Share2, MessageCircle, Phone } from 'lucide-react';
import { BlogPostItem } from '../types';
import { ASTROLOGER_PROFILE } from '../data/astrologyData';

interface ArticleModalProps {
  article: BlogPostItem | null;
  onClose: () => void;
  onOpenWhatsApp: (topic?: string) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose, onOpenWhatsApp }) => {
  if (!article) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#120D24] border-t sm:border border-[#D4AF37]/40 rounded-t-3xl sm:rounded-3xl max-w-3xl w-full p-5 sm:p-8 pb-safe relative shadow-2xl max-h-[90dvh] overflow-y-auto animate-sheet-up"
      >
        <div className="w-10 h-1.5 rounded-full bg-[#D4AF37]/35 mx-auto mb-3 sm:hidden" />

        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-article-modal-btn"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A89C86] hover:text-[#F3EFE6] rounded-full hover:bg-white/10 soft-press"
          aria-label="Close article"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Meta */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs mb-3 pr-10">
          <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#FFDF78] font-bold uppercase tracking-wider border border-[#D4AF37]/40">
            {article.category}
          </span>
          <span className="text-[#A89C86] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            {article.date}
          </span>
          <span className="text-[#A89C86] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            {article.readTime}
          </span>
        </div>

        {/* Title */}
        <h2 className="font-heading text-xl sm:text-3xl font-bold text-[#F3EFE6] mb-4 leading-tight">
          {article.title}
        </h2>

        {/* Hero Article Image */}
        <div className="h-52 sm:h-72 w-full rounded-2xl overflow-hidden mb-5 sm:mb-6 bg-[#160E2C] border border-[#D4AF37]/20">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover filter brightness-95"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-invert max-w-none text-sm text-[#D8CCA8] leading-relaxed space-y-4 whitespace-pre-line">
          {article.content}
        </div>

        {/* Tags */}
        <div className="mt-7 sm:mt-8 pt-4 border-t border-[#D4AF37]/15 flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
          {article.tags.map((tag, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md bg-[#1B1435] text-[11px] text-[#C4B79E] border border-[#D4AF37]/15">
              #{tag}
            </span>
          ))}
        </div>

        {/* Astrologer Author Box & CTA */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#181130] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left w-full sm:w-auto">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold shrink-0">
              ॐ
            </div>
            <div>
              <div className="text-xs font-bold text-[#F3EFE6]">Written by {article.author}</div>
              <div className="text-[10px] text-[#D4AF37]">Vedic Jyotish Ratna • Pune, Maharashtra</div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenWhatsApp(`Discussion regarding: ${article.title}`);
              }}
              className="min-h-[46px] px-4 py-2.5 rounded-2xl sm:rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md cursor-pointer flex items-center justify-center gap-1.5 soft-press"
            >
              <MessageCircle className="w-4 h-4 text-white shrink-0" />
              <span>WhatsApp</span>
            </button>

            <a
              href={`tel:${ASTROLOGER_PROFILE.phone}`}
              className="min-h-[46px] px-4 py-2.5 rounded-2xl sm:rounded-xl text-xs font-bold text-[#0B0914] bg-gradient-to-r from-[#FDE08B] via-[#D4AF37] to-[#B38E1B] hover:from-[#FFF1B8] shadow-md cursor-pointer flex items-center justify-center gap-1.5 font-sans-ui soft-press"
            >
              <Phone className="w-4 h-4 text-[#0B0914] shrink-0" />
              <span>Call Guru</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

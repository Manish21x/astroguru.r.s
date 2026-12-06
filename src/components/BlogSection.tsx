import React from 'react';
import { BookOpen, Calendar, Clock, ArrowRight, Sparkles, HeartHandshake, Compass, Gem, Flame, Globe, TrendingUp } from 'lucide-react';
import { BLOG_POSTS_DATA } from '../data/astrologyData';
import { BlogPostItem } from '../types';

interface BlogSectionProps {
  onSelectArticle: (article: BlogPostItem) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectArticle }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Marriage Astrology':
        return <HeartHandshake className="w-3.5 h-3.5 text-[#FFDF78]" />;
      case 'Planetary Transits':
        return <Globe className="w-3.5 h-3.5 text-[#FFDF78]" />;
      case 'Vastu Shastra':
        return <Compass className="w-3.5 h-3.5 text-[#FFDF78]" />;
      case 'Career Astrology':
        return <TrendingUp className="w-3.5 h-3.5 text-[#FFDF78]" />;
      case 'Vedic Remedies':
        return <Gem className="w-3.5 h-3.5 text-[#FFDF78]" />;
      case 'Spiritual Growth':
        return <Flame className="w-3.5 h-3.5 text-[#FFDF78]" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-[#FFDF78]" />;
    }
  };

  return (
    <section id="blog" className="py-14 sm:py-20 bg-[#0B0914] relative border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Vedic Knowledge Portal</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-[#F3EFE6] tracking-tight text-balance">
            Latest <span className="text-gold-gradient">Astrology Insights</span>
          </h2>
          <p className="text-[#CBBCA0] text-sm sm:text-lg">
            Ancient Sanskrit Jyotish teachings, planetary transit deep dives, and scriptural clarity for modern life.
          </p>
        </div>

        {/* Mobile Smooth Snap Carousel -> Desktop 3-Column Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {BLOG_POSTS_DATA.map((post) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              onClick={() => onSelectArticle(post)}
              className="bg-cosmic-card bg-cosmic-card-hover rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 transform sm:hover:-translate-y-1.5 border border-[#D4AF37]/20 group shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/10 shrink-0 w-[84vw] sm:w-[68vw] md:w-auto snap-center cursor-pointer soft-press"
            >
              <div>
                {/* Article Image with Topic-Accurate Category Overlay */}
                <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#160F2E]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-95 contrast-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0914] via-[#0B0914]/30 to-transparent" />
                  
                  {/* Topic Pill Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0B0914]/90 text-[#FFDF78] border border-[#D4AF37]/50 backdrop-blur-md shadow-md flex items-center gap-1.5">
                    {getCategoryIcon(post.category)}
                    <span>{post.category}</span>
                  </span>
                </div>

                {/* Article Content */}
                <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                  {/* Meta: Read time & Date */}
                  <div className="flex items-center space-x-3 text-[11px] text-[#A89C86]">
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3 h-3 text-[#D4AF37]" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-[#D4AF37]" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#F3EFE6] group-hover:text-[#FFDF78] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-[#C4B79E] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More Link Footer */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 border-t border-[#D4AF37]/10 flex items-center justify-between">
                <span className="text-[11px] text-[#A89C86] font-medium truncate pr-2">By {post.author}</span>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArticle(post);
                  }}
                  id={`read-article-${post.id}`}
                  className="min-h-[36px] text-xs font-bold text-[#FFDF78] hover:text-[#FFF] hover:underline transition-colors flex items-center space-x-1 cursor-pointer shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

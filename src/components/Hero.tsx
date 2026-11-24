import { useTranslations } from 'next-intl';
import { ATTRACTION } from '@/lib/attraction';

type PlaceHero = {
  title: string;
  subtitle: string;
  image: string;
  imageSet?: string;
  alt: string;
  hours: string;
  maps: string;
  reviews: string;
};

export default function Hero({ place }: { place?: PlaceHero }) {
  const t = useTranslations('hero');
  const ta = useTranslations('accessibility');

  return (
    <section className="relative min-h-screen flex items-end pb-16 sm:pb-24 overflow-hidden">
      {/* Background image（WebP 优先，JPEG 兜底；主视觉预加载优先） */}
      <div className="absolute inset-0">
        <picture>
          {!place && <source
            type="image/webp"
            srcSet={ATTRACTION.heroImagePath.replace(/\.jpe?g$/i, '.webp')}
          />}
          <img
            src={place?.image ?? ATTRACTION.heroImagePath}
            srcSet={place?.imageSet}
            alt={place?.alt ?? ta('heroAlt')}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          {!place && t.has('tagline') && (
            <p className="uppercase tracking-[0.25em] text-white/85 text-xs sm:text-sm mb-4 animate-fade-in-up">
              {t('tagline')}
            </p>
          )}
          {/* H1：全页唯一，含官方全称与城市 */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in-up">
            {place?.title ?? t('title')}
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-8 animate-fade-in-up animation-delay-100 font-light">
            {place?.subtitle ?? t('subtitle')}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 mb-8 animate-fade-in-up animation-delay-200">
            {place ? <a href={place.maps} target="_blank" rel="noopener noreferrer" className="text-white text-sm bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/25">{place.reviews}</a> : <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#f0b429" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span className="text-white text-sm font-medium">{t('rating')}</span>
              <span className="text-white/60 text-xs">({t('reviewCount')})</span>
            </div>}
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="text-white text-sm">{place?.hours ?? t('hours')}</span>
            </div>
            <a
              href={place?.maps ?? ATTRACTION.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="text-white text-sm">{t('openMaps')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity="0.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </section>
  );
}

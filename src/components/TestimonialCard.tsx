import type { Locale, Testimonial } from '../types';

type TestimonialCardProps = {
  item: Testimonial;
  locale: Locale;
};

export function TestimonialCard({ item, locale }: TestimonialCardProps) {
  return (
    <article className="testimonial-card reveal">
      <div className="testimonial-stars" aria-label={`${item.stars} stars`}>
        {'★'.repeat(item.stars)}
      </div>
      <p className="testimonial-theme">{item.theme[locale]}</p>
      <blockquote>{item.quote[locale]}</blockquote>
      <footer>{item.sourceName}</footer>
    </article>
  );
}

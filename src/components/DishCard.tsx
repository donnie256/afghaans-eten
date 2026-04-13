import type { Dish, Locale } from '../types';

type DishCardProps = {
  dish: Dish;
  locale: Locale;
};

export function DishCard({ dish, locale }: DishCardProps) {
  return (
    <article className={`dish-card reveal accent-${dish.accent}`}>
      {dish.image ? (
        <div className="dish-card-image" aria-hidden="true">
          <img src={dish.image} alt="" />
        </div>
      ) : null}
      <div className="dish-card-content">
        <div className="dish-card-badge">{dish.badge[locale]}</div>
        <h3>{dish.title[locale]}</h3>
        <p>{dish.description[locale]}</p>
      </div>
    </article>
  );
}

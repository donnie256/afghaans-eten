import type { Locale } from '../types';

type LanguageSwitcherProps = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageSwitcher({ locale, onChange }: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" aria-label="Language switcher">
      <button
        type="button"
        className={locale === 'nl' ? 'is-active' : undefined}
        onClick={() => onChange('nl')}
      >
        NL
      </button>
      <button
        type="button"
        className={locale === 'en' ? 'is-active' : undefined}
        onClick={() => onChange('en')}
      >
        EN
      </button>
    </div>
  );
}

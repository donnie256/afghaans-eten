import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  body?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, body, children, className }: SectionProps) {
  return (
    <section id={id} className={`section ${className ?? ''}`.trim()}>
      {(eyebrow || title || body) && (
        <div className="section-heading reveal">
          {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
          {title ? <h2>{title}</h2> : null}
          {body ? <p className="section-body">{body}</p> : null}
        </div>
      )}
      {children}
    </section>
  );
}

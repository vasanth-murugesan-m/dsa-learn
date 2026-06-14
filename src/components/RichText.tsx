import { Fragment, type ReactNode } from 'react';

/** Renders a subset of markdown: paragraphs, **bold**, and `inline code`. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split('\n').filter((p) => p.trim().length > 0);
  return (
    <div className={className}>
      {paragraphs.map((p, i) => (
        <p key={i} className="mb-3 last:mb-0 leading-relaxed">
          {renderInline(p)}
        </p>
      ))}
    </div>
  );
}

export function renderInline(text: string): ReactNode {
  // Split on **bold** and `code`, keeping the delimiters.
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-brand-soft"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={i}>{tok}</Fragment>;
  });
}

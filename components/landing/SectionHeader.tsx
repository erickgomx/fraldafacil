import React from 'react';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
  className?: string;
}

/**
 * Cabeçalho padronizado no sistema tipográfico e cromático original da Fralda Online.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${
        isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'
      } ${className}`}
    >
      {eyebrow ? (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.14em] block mb-2 ${
            light ? 'text-[#F49D8B]' : 'text-terracotta'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}

      <h2 className={`t-h2 ${light ? '!text-white' : ''}`}>{title}</h2>

      {subtitle ? (
        <p className={`mt-3 t-lead ${light ? '!text-stone-300' : ''}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeader;

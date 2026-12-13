import React from 'react';

const ASPECT_CLASSES = {
  '1:1': 'aspect-square',
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

const TAG_STYLES = {
  DOCTOR: 'bg-[#134E4A] text-white',
  TEAM: 'bg-[#134E4A] text-white',
  CLINIC: 'bg-[#0F766E] text-white',
  SUITE: 'bg-[#0F766E] text-white',
  HERO: 'bg-[#134E4A] text-white',
  PHOTO: 'bg-[#134E4A] text-white',
};

/**
 * Archetype A Anti-Stock-Photo compliant PhotoSlot component.
 * Renders a soft, contrast-checked dashed placeholder frame when no verified portrait/clinic photo
 * is supplied, and switches cleanly to a CLS-safe <img> when `src` is provided.
 */
export default function PhotoSlot({
  src = '',
  alt = '',
  label = '[PHOTO: Verified clinic asset pending]',
  tag = 'PHOTO',
  aspect = '3:4',
  width = 800,
  height = 1067,
  caption = '',
  priority = false,
  className = '',
}) {
  const aspectClass = ASPECT_CLASSES[aspect] || ASPECT_CLASSES['3:4'];
  const badgeStyle = TAG_STYLES[tag] || TAG_STYLES.PHOTO;

  if (src) {
    return (
      <figure className={`m-0 ${className}`}>
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-teal-900/15 bg-[#CCFBF1]/30 ${aspectClass}`}
        >
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className="h-full w-full object-cover"
          />
        </div>
        {caption ? (
          <figcaption className="mt-2.5 text-sm text-[#334155]">{caption}</figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={`m-0 ${className}`}>
      <div
        role="img"
        aria-label={alt || label}
        className={`relative flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0F766E]/45 bg-[#CCFBF1]/35 p-6 text-center ${aspectClass}`}
      >
        <span
          className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${badgeStyle}`}
        >
          {tag} SLOT · {aspect}
        </span>

        <svg
          aria-hidden="true"
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="mb-3 text-[#134E4A]"
        >
          <rect
            x="4"
            y="6"
            width="28"
            height="24"
            rx="5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="14" cy="14" r="2.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M7 26l7-7 5 5 4.5-4.5L29 26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="max-w-xs text-sm font-semibold leading-snug text-[#134E4A]">
          {label}
        </p>
        <p className="mt-2 text-xs text-[#334155]">
          Zero stock portraits · Reserved for verified Irish clinic photography
        </p>
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-sm text-[#334155]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

import type { SVGProps } from "react";

/**
 * `source/p/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="p" className={styles.image} />
 */
export function PLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 10.802 32" {...named} {...properties}>
      <path
        d="M 0 27.3 L 2.332 27.3 L 2.332 22.416 C 2.97 23.56 4.29 24.264 5.786 24.264 C 9.196 24.264 10.802 21.448 10.802 18.148 C 10.802 14.848 9.218 12.032 5.786 12.032 C 4.224 12.032 2.926 12.736 2.244 14.078 L 2.2 12.296 L 0 12.296 Z M 5.368 22.24 C 3.476 22.24 2.332 20.854 2.332 18.148 C 2.332 15.442 3.498 14.056 5.368 14.056 C 7.238 14.056 8.382 15.574 8.382 18.148 C 8.382 20.722 7.238 22.24 5.368 22.24 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="10.802" y2="24" />
          <line x1="0" y1="16" x2="10.802" y2="16" />
          <line x1="0" y1="8" x2="10.802" y2="8" />
        </g>
        <rect x="0" y="0" width="10.802" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

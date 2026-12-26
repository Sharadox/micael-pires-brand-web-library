import type { SVGProps } from "react";

/**
 * `source/p/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="p" className={styles.image} />
 */
export function PLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.264 32" {...named} {...properties}>
      <path
        d="M 0 27.3 L 2.816 27.3 L 2.816 22.394 C 3.454 23.56 4.752 24.264 6.248 24.264 C 9.592 24.264 11.264 21.514 11.264 18.126 C 11.264 14.738 9.614 11.988 6.27 11.988 C 4.708 11.988 3.432 12.692 2.75 14.012 L 2.706 12.252 L 0 12.252 Z M 5.588 21.976 C 3.85 21.976 2.816 20.678 2.816 18.126 C 2.816 15.574 3.872 14.276 5.588 14.276 C 7.304 14.276 8.338 15.706 8.338 18.126 C 8.338 20.546 7.304 21.976 5.588 21.976 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="11.264" y2="24" />
          <line x1="0" y1="16" x2="11.264" y2="16" />
          <line x1="0" y1="8" x2="11.264" y2="8" />
        </g>
        <rect x="0" y="0" width="11.264" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

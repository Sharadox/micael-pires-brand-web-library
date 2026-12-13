import type { SVGProps } from "react";

/**
 * `source/m/left-to-right/sans-serif/emphasis/uppercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <MLeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate label="m" className={styles.image} />
 */
export function MLeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 16.324 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.86 24 L 2.86 13.22 L 6.798 23.978 L 9.526 23.978 L 13.464 13.22 L 13.464 24 L 16.324 24 L 16.324 8.38 L 12.474 8.38 L 8.162 20.48 L 3.85 8.38 L 0 8.38 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="16.324" y2="24" />
          <line x1="0" y1="16" x2="16.324" y2="16" />
          <line x1="0" y1="8" x2="16.324" y2="8" />
        </g>
        <rect x="0" y="0" width="16.324" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

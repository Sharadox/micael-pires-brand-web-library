import type { SVGProps } from "react";

/**
 * `source/application/name/english/left-to-right/sans-serif/emphasis/emphasis/black/brand/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ApplicationNameEnglishLeftToRightSansSerifEmphasisEmphasisBlackBrandTemplate label="application" className={styles.image} />
 */
export function ApplicationNameEnglishLeftToRightSansSerifEmphasisEmphasisBlackBrandTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 266.398 32" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <g>
        <line x1="0" y1="24" x2="266.398" y2="24" />
        <line x1="0" y1="16" x2="266.398" y2="16" />
        <line x1="0" y1="8" x2="266.398" y2="8" />
      </g>
      <rect x="0" y="0" width="266.398" height="32" rx="0" ry="0" />
    </svg>
  );
}

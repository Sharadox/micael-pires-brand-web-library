import type { SVGProps } from "react";

/**
 * `source/solidus/left-to-right/sans-serif/emphasis/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <SolidusLeftToRightSansSerifEmphasisBlackBrandAddTemplate label="solidus" className={styles.image} />
 */
export function SolidusLeftToRightSansSerifEmphasisBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.284 32" {...named} {...properties}>
      <path
        d="M 0 26.42 L 2.772 26.42 L 9.284 7.5 L 6.512 7.5 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="9.284" y2="24" />
          <line x1="0" y1="16" x2="9.284" y2="16" />
          <line x1="0" y1="8" x2="9.284" y2="8" />
        </g>
        <rect x="0" y="0" width="9.284" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

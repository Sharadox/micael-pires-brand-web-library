import type { SVGProps } from "react";

/**
 * `source/account/name/english/left-to-right/sans-serif/emphasis/emphasis/black/brand/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <AccountNameEnglishLeftToRightSansSerifEmphasisEmphasisBlackBrandTemplate label="account" className={styles.image} />
 */
export function AccountNameEnglishLeftToRightSansSerifEmphasisEmphasisBlackBrandTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 235.708 32" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <g>
        <line x1="0" y1="24" x2="235.708" y2="24" />
        <line x1="0" y1="16" x2="235.708" y2="16" />
        <line x1="0" y1="8" x2="235.708" y2="8" />
      </g>
      <rect x="0" y="0" width="235.708" height="32" rx="0" ry="0" />
    </svg>
  );
}

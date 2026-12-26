import type { SVGProps } from "react";

/**
 * `source/solidus/left-to-right/sans-serif/emphasis/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <SolidusLeftToRightSansSerifEmphasisBlackBrand label="solidus" className={styles.image} />
 */
export function SolidusLeftToRightSansSerifEmphasisBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.284 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 26.42 L 2.772 26.42 L 9.284 7.5 L 6.512 7.5 Z" />
    </svg>
  );
}

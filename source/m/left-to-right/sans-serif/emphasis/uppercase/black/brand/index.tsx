import type { SVGProps } from "react";

/**
 * `source/m/left-to-right/sans-serif/emphasis/uppercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <MLeftToRightSansSerifEmphasisUppercaseBlackBrand label="m" className={styles.image} />
 */
export function MLeftToRightSansSerifEmphasisUppercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 16.324 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.86 24 L 2.86 13.22 L 6.798 23.978 L 9.526 23.978 L 13.464 13.22 L 13.464 24 L 16.324 24 L 16.324 8.38 L 12.474 8.38 L 8.162 20.48 L 3.85 8.38 L 0 8.38 Z" />
    </svg>
  );
}

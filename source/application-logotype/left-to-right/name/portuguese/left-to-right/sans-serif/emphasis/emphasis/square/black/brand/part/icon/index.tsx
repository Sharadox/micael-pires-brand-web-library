import type { SVGProps } from "react";

/**
 * `source/application-logotype/left-to-right/name/portuguese/left-to-right/sans-serif/emphasis/emphasis/square/black/brand/part/icon/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ApplicationLogotypeLeftToRightNamePortugueseLeftToRightSansSerifEmphasisEmphasisSquareBlackBrandPartIcon label="application-logotype" className={styles.image} />
 */
export function ApplicationLogotypeLeftToRightNamePortugueseLeftToRightSansSerifEmphasisEmphasisSquareBlackBrandPartIcon({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 32 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path
        d="M 0 0 L 2.828427 0 L 14 11.171573 L 14 0 L 23 0 A 9 9 0 0 1 27.790623 1.38095 L 29.171573 0 L 32 0 L 32 32 L 28 32 L 28 16.483315 A 9 9 0 0 1 23 18 L 18 18 L 18 32 L 14 32 L 14 16.828427 L 4 6.828427 L 4 32 L 0 32 Z M 18 4 L 23 4 A 5 5 0 0 1 24.826157 4.345416 L 18 11.171573 Z M 27.654584 7.173843 A 5 5 0 0 1 23 14 L 20.828427 14 Z"
        fillRule="evenodd"
      />
    </svg>
  );
}

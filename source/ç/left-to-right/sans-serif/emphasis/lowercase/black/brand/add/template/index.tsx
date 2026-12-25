import type { SVGProps } from "react";

/**
 * `source/ç/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ÇLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="ç" className={styles.image} />
 */
export function ÇLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.264 32" {...named} {...properties}>
      <path
        d="M 5.632 29.016 C 7.128 29.016 8.294 28.224 8.294 26.772 C 8.294 25.672 7.634 24.836 6.182 24.726 L 6.534 24.22 C 9.152 23.956 10.956 22.24 11.264 19.666 L 8.36 19.534 C 8.14 21.184 7.15 21.976 5.786 21.976 C 3.96 21.976 2.926 20.568 2.926 18.126 C 2.926 15.706 3.96 14.276 5.786 14.276 C 7.15 14.276 8.118 15.068 8.36 16.564 L 11.264 16.41 C 10.912 13.616 8.756 11.988 5.786 11.988 C 2.288 11.988 0 14.43 0 18.126 C 0 21.492 1.87 23.802 4.84 24.198 L 4.356 25.034 L 5.148 25.804 C 6.402 25.804 6.666 26.178 6.666 26.706 C 6.666 27.234 6.248 27.542 5.566 27.542 C 4.862 27.542 4.466 27.256 4.224 26.662 L 2.882 27.234 C 3.234 28.268 4.18 29.016 5.632 29.016 Z"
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

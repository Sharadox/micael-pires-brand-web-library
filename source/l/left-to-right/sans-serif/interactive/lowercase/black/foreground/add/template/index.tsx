import type { SVGProps } from "react";

/**
 * `source/l/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <LLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="l" className={styles.image} />
 */
export function LLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 4.07 32" {...named} {...properties}>
      <path
        d="M 2.552 24 L 4.07 24 L 4.07 22.086 L 3.146 22.086 C 2.618 22.086 2.332 21.844 2.332 21.294 L 2.332 8.38 L 0 8.38 L 0 21.514 C 0 23.252 1.012 24 2.552 24 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="4.07" y2="24" />
          <line x1="0" y1="16" x2="4.07" y2="16" />
          <line x1="0" y1="8" x2="4.07" y2="8" />
        </g>
        <rect x="0" y="0" width="4.07" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/e/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ELeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="e" className={styles.image} />
 */
export function ELeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 10.824 32" {...named} {...properties}>
      <path
        d="M 5.544 24.264 C 8.118 24.264 10.032 22.812 10.648 20.634 L 8.228 20.48 C 7.854 21.58 6.93 22.262 5.566 22.262 C 3.696 22.262 2.53 21.118 2.42 18.83 L 10.824 18.83 L 10.824 18.236 C 10.824 14.298 8.668 12.032 5.478 12.032 C 2.134 12.032 0 14.452 0 18.148 C 0 21.844 2.134 24.264 5.544 24.264 Z M 2.42 17.07 C 2.684 15.09 3.806 14.012 5.478 14.012 C 7.062 14.012 8.206 15.002 8.36 17.07 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="10.824" y2="24" />
          <line x1="0" y1="16" x2="10.824" y2="16" />
          <line x1="0" y1="8" x2="10.824" y2="8" />
        </g>
        <rect x="0" y="0" width="10.824" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

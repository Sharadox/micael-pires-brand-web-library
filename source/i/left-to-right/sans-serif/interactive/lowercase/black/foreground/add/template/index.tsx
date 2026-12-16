import type { SVGProps } from "react";

/**
 * `source/i/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ILeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="i" className={styles.image} />
 */
export function ILeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.42 32" {...named} {...properties}>
      <path
        d="M 0 10.602 L 2.42 10.602 L 2.42 8.27 L 0 8.27 Z M 0.044 24 L 2.376 24 L 2.376 12.296 L 0.044 12.296 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="2.42" y2="24" />
          <line x1="0" y1="16" x2="2.42" y2="16" />
          <line x1="0" y1="8" x2="2.42" y2="8" />
        </g>
        <rect x="0" y="0" width="2.42" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/i/left-to-right/sans-serif/interactive/lowercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ILeftToRightSansSerifInteractiveLowercaseBlackForeground label="i" className={styles.image} />
 */
export function ILeftToRightSansSerifInteractiveLowercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.42 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 10.602 L 2.42 10.602 L 2.42 8.27 L 0 8.27 Z M 0.044 24 L 2.376 24 L 2.376 12.296 L 0.044 12.296 Z" />
    </svg>
  );
}

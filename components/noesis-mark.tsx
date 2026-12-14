import type { SVGProps } from 'react';

/** The Noesis mark from the workbench header: two crossed orbits around a point. */
export function NoesisMark({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <ellipse cx="20" cy="20" rx="8" ry="18" transform="rotate(36 20 20)" />
      <ellipse cx="20" cy="20" rx="8" ry="18" transform="rotate(-36 20 20)" />
      <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

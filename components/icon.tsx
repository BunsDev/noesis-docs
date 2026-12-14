import type { SVGProps } from 'react';
import { iconBodies, type IconName } from './icon-data';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

/** A Phosphor icon inlined from components/icon-data.ts. No runtime fetch. */
export function Icon({ name, size = 16, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...props}
      dangerouslySetInnerHTML={{ __html: iconBodies[name] }}
    />
  );
}

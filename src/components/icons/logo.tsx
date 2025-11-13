import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 256 256"
      {...props}
    >
      <g fill="currentColor">
        <path d="M168 88a8 8 0 0 1-8 8h-16v-16a8 8 0 0 1 16 0v8Z" opacity="0.2"></path>
        <path d="M208 96a64.12 64.12 0 0 0-53.53-62a8 8 0 0 0-11 4.31A64 64 0 0 0 48 96a63.41 63.41 0 0 0 .54 8.71A32 32 0 0 0 8 136a31.94 31.94 0 0 0 31.5 32H72a8 8 0 0 0 0-16H39.5A16 16 0 0 1 40 123.18a8 8 0 0 0 7.82-8.17a48 48 0 0 1 95.81-4.2a8 8 0 0 0 10.74 3.58A48 48 0 0 1 208 144a47.34 47.34 0 0 1-1.39 12H184a8 8 0 0 0 0 16h25.43A48 48 0 0 0 208 96Zm-40-8v24a8 8 0 0 1-8 8h-24a8 8 0 0 1 0-16h16V88a8 8 0 0 1 16 0Z"></path>
      </g>
    </svg>
  );
}

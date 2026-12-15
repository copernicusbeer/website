import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  position?: string;
}

const OrbitPhoto = ({ src, alt, position = 'center' }: Props) => (
  <div className="relative aspect-square">
    <Image
      fill
      src={src}
      alt={alt}
      unoptimized
      className="rounded-full object-cover grayscale"
      style={{ objectPosition: position }}
    />
    <svg
      aria-hidden="true"
      className="portrait-orbit absolute inset-0 w-full overflow-visible"
      viewBox="-200 -200 400 400"
    >
      <g transform="rotate(-19)">
        <path
          d="M-190 -56 A235 96 0 1 0 190 -56"
          stroke="var(--cap)"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="-130" cy="80" r="10" fill="var(--cap)" />
      </g>
    </svg>
  </div>
);

export default OrbitPhoto;

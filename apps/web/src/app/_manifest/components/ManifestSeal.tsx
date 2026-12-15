import Image from 'next/image';

const ManifestSeal = () => (
  <div
    aria-hidden="true"
    className="enter-art relative mx-auto aspect-square w-[82%] max-w-116 -rotate-12 compact:col-start-2 compact:row-start-1 compact:w-[clamp(80px,24vw,136px)]"
  >
    <svg
      viewBox="-150 -150 300 300"
      className="absolute inset-0 size-full text-cap motion-safe:animate-[spin_90s_linear_infinite]"
    >
      <circle r="140" fill="currentColor" />
      {Array.from({ length: 24 }, (_, index) => (
        <circle
          key={index}
          cx="0"
          cy="-129"
          r="19"
          fill="currentColor"
          transform={`rotate(${index * 15})`}
        />
      ))}
      <circle r="121" stroke="var(--stock)" fill="none" />
      <circle r="89" stroke="var(--stock)" fill="none" />
      <defs>
        <path id="seal-ring" d="M0 -98a98 98 0 1 1 0 196a98 98 0 1 1 0 -196" />
      </defs>
      <text
        fill="var(--stock)"
        className="font-display text-lg tracking-widest"
      >
        <textPath href="#seal-ring" textLength="616">
          {'COPERNICUS BEER ✶ HUZZAH ✶ '.repeat(2)}
        </textPath>
      </text>
    </svg>
    <Image
      src="/images/logo.png"
      width={512}
      height={512}
      alt=""
      unoptimized
      className="absolute inset-[22%] size-[56%] rounded-full"
    />
  </div>
);

export default ManifestSeal;

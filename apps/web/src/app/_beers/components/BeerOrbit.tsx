import twMerge from '@/app/_ui/utils/twMerge';

const BeerOrbit = ({ reverse = false }: { reverse?: boolean }) => (
  <svg
    viewBox="0 0 500 280"
    className={twMerge(
      'absolute w-[108%] overflow-visible',
      reverse ? 'rotate-17' : '-rotate-17'
    )}
    aria-hidden="true"
  >
    <ellipse
      cx="250"
      cy="140"
      rx="246"
      ry="76"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.25"
    />
    <circle
      className="satellite"
      cx="60"
      cy="188.3"
      r="8"
      fill="currentColor"
      stroke="var(--stock)"
      strokeWidth="2"
    />
  </svg>
);

export default BeerOrbit;

import OWNER_COUNT from '@/app/_content/data/owners';

const OwnerOrbit = ({ front = false }: { front?: boolean }) => (
  <svg
    className="absolute inset-0 size-full overflow-visible"
    viewBox="-200 -200 400 400"
  >
    {front && (
      <defs>
        <clipPath id="owner-front">
          <rect x="-240" y="0" width="480" height="90" />
        </clipPath>
      </defs>
    )}
    <g
      transform="rotate(-19)"
      clipPath={front ? 'url(#owner-front)' : undefined}
    >
      <ellipse rx="228" ry="81" stroke="currentColor" fill="none" />
      {Array.from({ length: OWNER_COUNT }, (_, index) => {
        const angle = (index * 2 * Math.PI) / OWNER_COUNT;

        return (
          <circle
            key={index}
            style={{ animationDelay: `-${index * 3}s` }}
            cx={(228 * Math.cos(angle)).toFixed(3)}
            cy={(81 * Math.sin(angle)).toFixed(3)}
            r="5"
            fill="currentColor"
            stroke="var(--stock)"
            strokeWidth="1.5"
          />
        );
      })}
    </g>
  </svg>
);

export default OwnerOrbit;

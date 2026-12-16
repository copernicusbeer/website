const orbits = [
  { radius: 229, height: 54, angle: -52, frontPhase: 25, backPhase: 208 },
  { radius: 244, height: 87, angle: -10, frontPhase: 18, backPhase: 319 }
];

const OrbitHalf = ({ front }: { front: boolean }) => (
  <g opacity={front ? 1 : 0.65}>
    {orbits.map(({ radius, height, angle, frontPhase, backPhase }, index) => {
      const theta = ((front ? frontPhase : backPhase) * Math.PI) / 180;
      const x = (radius * Math.cos(theta)).toFixed(3);
      const y = (height * Math.sin(theta)).toFixed(3);

      return (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d={`M${radius} 0 A${radius} ${height} 0 0 ${front ? 1 : 0} ${-radius} 0`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          {front && index === 1 ? (
            <g transform={`translate(${x} ${y})`}>
              <circle
                r="21"
                className="fill-cap stroke-cap"
                strokeWidth="5"
                strokeDasharray="4.3 3.03"
              />
              <image
                href="/images/logo.png"
                x="-17"
                y="-17"
                width="34"
                height="34"
              />
            </g>
          ) : front || index === 0 ? (
            <circle cx={x} cy={y} r={front ? 8 : 5} />
          ) : null}
        </g>
      );
    })}
  </g>
);

const ManifestOrbit = ({
  className,
  id
}: {
  className: string;
  id?: string;
}) => (
  <svg
    id={id}
    aria-hidden="true"
    viewBox="-270 -230 540 460"
    className={className}
  >
    <OrbitHalf front={false} />
    <image
      href="/images/manifest-globe.svg"
      x="-142"
      y="-142"
      width="284"
      height="284"
    />
    <OrbitHalf front />
  </svg>
);

export default ManifestOrbit;

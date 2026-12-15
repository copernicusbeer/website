import OWNER_COUNT from '@/app/_content/data/owners';
import Typography from '@/app/_ui/components/Typography/Typography';

interface Step {
  heading: string;
  body: string;
}

interface Props {
  proposal: Step;
  decision: Step;
  brewing: Step;
}

const BrewingProcess = ({ proposal, decision, brewing }: Props) => (
  <ol className="mx-auto my-0 grid max-w-7xl list-none grid-cols-3 p-0 compact:max-w-lg compact:grid-cols-1">
    {[proposal, decision, brewing].map(({ heading, body }, index) => (
      <li
        key={heading}
        className="relative grid content-start justify-items-center px-6 text-center compact:grid-cols-[4rem_1fr] compact:items-start compact:justify-items-start compact:gap-x-5 compact:px-0 compact:text-left compact:not-last:pb-10"
      >
        {index < 2 && (
          <span
            aria-hidden="true"
            className="absolute top-12 left-1/2 h-px w-full bg-stock/50 compact:top-8 compact:left-8 compact:h-full compact:w-px"
          />
        )}
        <svg
          aria-hidden="true"
          viewBox="-50 -50 100 100"
          className="relative mb-6 size-24 bg-ink compact:row-span-2 compact:mb-0 compact:size-16"
          fill="var(--color-cap)"
        >
          {index === 0 && (
            <>
              <ellipse
                rx="46"
                ry="17"
                stroke="currentColor"
                fill="none"
                transform="rotate(-20)"
              />
              <circle r="23" />
            </>
          )}
          {index === 1 &&
            Array.from({ length: OWNER_COUNT }, (_, i) => (
              <circle
                key={i}
                cy="-37"
                r="3.3"
                transform={`rotate(${(i * 360) / OWNER_COUNT})`}
              />
            ))}
          {index === 2 && (
            <>
              <path
                d="M0 -24 L-24 16 H24 Z"
                fill="none"
                stroke="currentColor"
              />
              <circle cy="-24" r="13" />
              <circle cx="-24" cy="16" r="13" />
              <circle cx="24" cy="16" r="13" />
            </>
          )}
        </svg>
        <Typography as="h3" variant="headingSm">
          {heading}
        </Typography>
        <Typography as="p" variant="bodyMd" className="mt-3 mb-0 max-w-[31ch]">
          {body}
        </Typography>
      </li>
    ))}
  </ol>
);

export default BrewingProcess;

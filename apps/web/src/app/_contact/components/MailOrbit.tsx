import OrbitPrint from '@/app/_ui/components/OrbitPrint';
import '@/app/_contact/styles/contact.css';

const MailOrbit = () => (
  <div className="mail-orbit info-art relative mx-auto" aria-hidden="true">
    <OrbitPrint moon={false} />
    <svg
      className="absolute inset-0 w-full overflow-visible"
      viewBox="0 0 480 340"
    >
      <g transform="rotate(-16 240 170)">
        <g className="letter">
          <rect
            x="-36"
            y="-24"
            width="72"
            height="48"
            rx="6"
            fill="var(--cap)"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M-34 -21 L-4 3 Q0 6 4 3 L34 -21 M-33 21 L-10 -2 M33 21 L10 -2"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <circle
            r="7"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
      </g>
    </svg>
  </div>
);

export default MailOrbit;

const LostPlanet = () => (
  <svg
    viewBox="0 0 360 360"
    fill="none"
    stroke="currentColor"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <defs>
      <path
        id="spark"
        fill="currentColor"
        stroke="none"
        d="M0 -20Q2 -2 16 0Q2 2 0 20Q-2 2 -16 0Q-2 -2 0 -20"
      />
    </defs>
    <use href="#spark" x="48" y="81" />
    <use href="#spark" x="297" y="281" />
    <g transform="rotate(-19 180 180)">
      <ellipse cx="180" cy="180" rx="211" ry="49" strokeWidth="2" />
      <circle cx="180" cy="180" r="141" fill="var(--color-cap)" stroke="none" />
      <path
        stroke="var(--color-stock)"
        strokeWidth="2"
        d="M68 123Q100 58 180 50M62 137l2-5"
      />
      <g
        transform="rotate(19 180 180)"
        stroke="var(--color-ink)"
        strokeWidth="6"
      >
        <path d="M107 137q12 -23 34 -15M204 105q20 -14 36 4M174 135l-17 42q11 6 22 0M166 251q20-18 46-9" />
        <g className="pupils" fill="currentColor">
          <ellipse cx="133" cy="157" rx="5" ry="12" />
          <ellipse cx="219" cy="141" rx="5" ry="12" />
        </g>
      </g>
      <path strokeWidth="2" d="M-31 180a211 49 0 0 0 422 0" />
      <circle
        className="lost-moon"
        r="11"
        fill="currentColor"
        stroke="var(--color-stock)"
        strokeWidth="3"
        cx="30"
        cy="214"
      />
    </g>
  </svg>
);

export default LostPlanet;

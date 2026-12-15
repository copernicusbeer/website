interface Props {
  moon: boolean;
}

const OrbitPrint = ({ moon }: Props) => (
  <svg
    viewBox="0 0 480 340"
    className="w-full max-w-137.5 overflow-visible"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <g transform="rotate(-16 240 170)">
      <ellipse cx="240" cy="170" rx="240" ry="76" strokeWidth="1.7" />
      <circle cx="56" cy="219" r="9" fill="currentColor" />
      <circle cx="446" cy="131" r="5" fill="currentColor" />
    </g>
    {[
      [73, 88, 1],
      [404, 242, 0.85],
      [363, 57, 0.48],
      [114, 287, 0.55],
      [55, 130, 0.38],
      [427, 215, 0.3]
    ].map(([x, y, k]) => (
      <path
        key={x}
        transform={`translate(${x} ${y}) scale(${k})`}
        d="M0 -21 Q2 -2 17 0 Q2 2 0 21 Q-2 2 -17 0 Q-2 -2 0 -21"
        fill="currentColor"
        stroke="none"
      />
    ))}
    {moon ? (
      <g className="crescent" transform="rotate(-9 240 170)">
        <path
          d="M267 39C180 95 234 242 365 209C342 302 224 343 142 267C58 188 122 38 267 39Z"
          fill="var(--cap)"
        />
        <path
          d="M144 96Q133 103 124 146M138 166l-12 22M139 186l-9 18M144 200l-8 15M149 213l-6 13M155 225l-4 9"
          strokeWidth="2"
        />
        <path
          d="M152 130Q180 134 194 155Q171 149 152 130Z"
          fill="currentColor"
        />
        <ellipse cx="176" cy="163" rx="6" ry="11" fill="currentColor" />
        <path d="M207 145Q209 175 232 181Q211 196 199 188M157 191Q184 255 265 224M150 199l15-14M181 220l9 23 10-14M239 230l11 12 3-14" />
        <g transform="translate(309 128) rotate(34)">
          <path d="M0 65V-45M-24-30v14Q-24 7 0 7T24-16v-14" />
          {[-24, 0, 24].map((x) => (
            <path
              key={x}
              transform={`translate(${x} ${x === 0 ? -52 : -37})`}
              d="M0 0l-6 12 6-3 6 3Z"
              fill="currentColor"
              strokeWidth="2"
            />
          ))}
        </g>
      </g>
    ) : (
      <g transform="rotate(10 240 170)">
        <g className="rays">
          {Array.from({ length: 36 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 10} 240 170)`}
              d={i % 2 ? 'M240 63v-22' : 'M240 62q-6 -16 0 -27t1 -19'}
            />
          ))}
        </g>
        <circle cx="240" cy="170" r="92" fill="var(--stock)" />
        <circle cx="240" cy="170" r="84" strokeWidth="1.6" />
        <path d="M182 145q18-20 38-1M260 144q20-20 37 2M187 162q14 15 28 0M265 162q12 15 26-1M241 137l-12 44q10 8 21 0M201 194q39 45 78 0M196 201l12-12M273 188l11 12" />
        <path
          d="M181 181l-4 8m12-8-4 8m13-9-4 8m89-8-4 8m13-8-4 8m13-8-4 8"
          strokeWidth="2"
        />
      </g>
    )}
  </svg>
);

export default OrbitPrint;

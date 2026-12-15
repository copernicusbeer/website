interface Props {
  title: string;
  artwork: string;
  label: string;
  home: boolean;
  pair: boolean;
  dark: boolean;
}

const paper = '#fff7e8';
const ink = '#160f0e';
const red = '#f24031';

const Preview = ({ title, artwork, label, home, pair, dark }: Props) => {
  const color = dark ? paper : ink;
  const centre = home ? 600 : 890;
  const width = pair ? 282 : 174;
  const height = pair ? 510 : 557;
  const orbit = home
    ? 'M 80 402 C 55 221 1095 57 1120 238'
    : 'M 622 370 C 600 231 1136 131 1158 270';
  const front = home
    ? 'M 80 402 C 105 583 1145 419 1120 238'
    : 'M 622 370 C 644 509 1180 409 1158 270';

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: dark ? ink : paper,
        color,
        fontFamily: 'Anton'
      }}
    >
      {home ? (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 139,
            width: '100%',
            justifyContent: 'center',
            color: red,
            fontSize: 258,
            letterSpacing: -8,
            lineHeight: 1
          }}
        >
          COPERNICUS
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 64,
              left: 64,
              fontFamily: 'Mono',
              fontSize: 29,
              letterSpacing: 1
            }}
          >
            COPERNICUS BEER
          </div>
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              top: 120,
              left: 60,
              width: 532,
              height: 390,
              alignItems: 'center',
              fontSize: title.length > 20 ? 84 : 100,
              letterSpacing: -2,
              lineHeight: 1.07,
              color: dark ? paper : red
            }}
          >
            {title.toUpperCase()}
          </div>
          <div
            style={{
              position: 'absolute',
              left: centre - 201,
              top: 114,
              width: 402,
              height: 402,
              borderRadius: '50%',
              background: red
            }}
          />
        </>
      )}
      <svg
        width="1200"
        height="630"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <path d={orbit} fill="none" stroke={color} strokeWidth="2" />
      </svg>
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          top: (630 - height) / 2,
          left: centre - width / 2,
          width,
          height,
          transform: pair ? 'rotate(-6deg)' : 'rotate(13deg)',
          backgroundImage: 'url(' + artwork + ')',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <svg
        width="1200"
        height="630"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <path d={front} fill="none" stroke={color} strokeWidth="2" />
        <circle
          cx={home ? 257 : 718}
          cy={home ? 478 : 433}
          r="17"
          fill={home ? red : color}
          stroke={dark ? ink : paper}
          strokeWidth="4"
        />
      </svg>
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 64,
          bottom: 48,
          width: home ? 254 : 540,
          fontFamily: 'Mono',
          fontSize: 26,
          letterSpacing: 1
        }}
      >
        {label.toUpperCase()}
      </div>
      {home && (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            right: 64,
            bottom: 48,
            fontFamily: 'Mono',
            fontSize: 26,
            letterSpacing: 1
          }}
        >
          {title.toUpperCase()}
        </div>
      )}
    </div>
  );
};

export default Preview;

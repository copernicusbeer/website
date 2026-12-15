interface Props {
  title: string;
  portrait: string;
  label: string;
}

const Preview = ({ title, portrait, label }: Props) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      background: '#fff7e8',
      color: '#180f0f',
      padding: 64
    }}
  >
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 560,
        marginRight: 90
      }}
    >
      <div style={{ display: 'flex', fontSize: 42 }}>COPERNICUS BEER</div>
      <div
        style={{
          display: 'flex',
          color: '#f33e30',
          fontSize: title.length > 18 ? 78 : 96,
          lineHeight: 1.12,
          whiteSpace: 'pre-wrap',
          marginTop: 30,
          marginBottom: 36
        }}
      >
        {title.toUpperCase()}
      </div>
      <div style={{ display: 'flex', fontSize: 30, letterSpacing: 2 }}>
        {label.toUpperCase()}
      </div>
    </div>
    <div
      style={{
        display: 'flex',
        width: 412,
        height: 412,
        background: '#f33e30',
        borderRadius: '50%',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          width: 376,
          height: 376,
          borderRadius: '50%',
          backgroundImage: 'url(' + portrait + ')',
          backgroundSize: 'cover'
        }}
      />
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          width: 560,
          height: 490,
          border: '3px solid #180f0f',
          borderRadius: '50%',
          transform: 'rotate(-24deg)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 225,
            left: -17,
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: '#180f0f'
          }}
        />
      </div>
    </div>
  </div>
);

export default Preview;

import { ImageResponse } from 'next/og';

// Site-wide OG image (1200x630). File-based, so it cascades to every route
// that doesn't define a more specific one.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'inkPEEK — preview your tattoo on your own body before you commit';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#18181b',
          backgroundImage:
            'radial-gradient(ellipse at 50% 40%, #26262c 0%, #18181b 65%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            fontSize: 120,
            fontWeight: 800,
            letterSpacing: '-0.03em',
          }}
        >
          <span style={{ color: '#fafafa' }}>ink</span>
          <span style={{ color: '#f19a3e' }}>PEEK</span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 40,
            color: '#a1a1aa',
          }}
        >
          Try before you ink — preview tattoos on your own body
        </div>
        <div
          style={{
            marginTop: 48,
            display: 'flex',
            gap: 16,
          }}
        >
          {['Free', 'No sign-up', 'No photos saved'].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                padding: '10px 28px',
                borderRadius: 9999,
                border: '1px solid rgba(255,255,255,0.15)',
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: '#fafafa',
                fontSize: 26,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

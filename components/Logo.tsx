// inkPEEK mark — a rounded "preview window" holding a drop of ink.
// The frame uses currentColor so it adapts to the surrounding text color
// (light on dark headers, dark on light); the ink drop stays brand orange.
export function LogoMark({
  className = '',
  size = '1.05em',
}: {
  className?: string;
  size?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        marginRight: '0.36em',
        verticalAlign: '-0.18em',
        flex: 'none',
      }}
    >
      <rect
        x="8"
        y="10"
        width="48"
        height="44"
        rx="13"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
      />
      <path
        d="M32 22 C 36.6 28, 39.6 32, 39.6 36 A 7.6 7.6 0 1 1 24.4 36 C 24.4 32, 27.4 28, 32 22 Z"
        fill="#f19a3e"
      />
      <ellipse
        cx="28.5"
        cy="36"
        rx="1.8"
        ry="2.6"
        transform="rotate(-18 28.5 36)"
        fill="#fff"
        opacity="0.8"
      />
    </svg>
  );
}

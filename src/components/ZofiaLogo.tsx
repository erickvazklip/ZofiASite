interface ZofiaLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export default function ZofiaLogo({ variant = 'dark', className = '' }: ZofiaLogoProps) {
  const zofColor = variant === 'dark' ? '#FFFFFF' : '#1D3D5C';
  const taglineColor = variant === 'dark' ? '#8899BB' : '#7A8A9A';
  const teal = '#00C5A3';
  const font = "'Montserrat', 'Arial Black', Arial, sans-serif";

  return (
    <svg
      viewBox="0 0 285 95"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ZofIA Innovation Services"
      role="img"
    >
      <text
        x="5" y="73"
        fontFamily={font}
        fontWeight="800"
        fontSize="72"
        fill={zofColor}
      >
        Zof
      </text>
      <text
        x="148" y="73"
        fontFamily={font}
        fontWeight="800"
        fontSize="72"
        fill={teal}
      >
        IA
      </text>
      {/* Antenna — line + dot over the A */}
      <line x1="222" y1="20" x2="248" y2="6" stroke={teal} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="252" cy="4" r="5" fill={teal} />
      {/* Tagline */}
      <text
        x="142"
        y="91"
        fontFamily="'Inter', Arial, sans-serif"
        fontWeight="400"
        fontSize="10.5"
        fill={taglineColor}
        textAnchor="middle"
        letterSpacing="3.2"
      >
        INNOVATION SERVICES
      </text>
    </svg>
  );
}

export default function Monogram({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dimensions = {
    sm: { width: 60, height: 60, fontSize: 14 },
    md: { width: 100, height: 100, fontSize: 20 },
    lg: { width: 140, height: 140, fontSize: 28 },
  }[size];

  return (
    <svg
      width={dimensions.width}
      height={dimensions.height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Логотип АКОСТЭ — Алтайская краевая общественная организация специалистов судебно-технической экспертизы"
    >
      {/* Outer circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        stroke="#C9A24B"
        strokeWidth="1.5"
      />
      {/* Inner circle */}
      <circle
        cx="50"
        cy="50"
        r="43"
        stroke="#C9A24B"
        strokeWidth="0.5"
      />
      {/* Letter А */}
      <text
        x="30"
        y="58"
        fontFamily="'Playfair Display', serif"
        fontSize={dimensions.fontSize}
        fill="#C9A24B"
        textAnchor="middle"
        fontWeight="300"
      >
        А
      </text>
      {/* Letter К */}
      <text
        x="68"
        y="58"
        fontFamily="'Playfair Display', serif"
        fontSize={dimensions.fontSize}
        fill="#C9A24B"
        textAnchor="middle"
        fontWeight="300"
      >
        К
      </text>
      {/* Decorative line */}
      <line
        x1="48"
        y1="38"
        x2="52"
        y2="38"
        stroke="#C9A24B"
        strokeWidth="0.5"
      />
      {/* Small dot */}
      <circle
        cx="50"
        cy="32"
        r="1"
        fill="#C9A24B"
      />
    </svg>
  );
}

interface SvgProps {
  className?: string;
}

export function CapsuleSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-40 60 60)">
        {/* Full capsule outline with cream fill so it reads cleanly */}
        <rect
          x="36"
          y="16"
          width="48"
          height="88"
          rx="24"
          fill="var(--background)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        {/* Top emerald ink-washed half */}
        <path
          d="M36 60V40C36 26.7452 46.7452 16 60 16C73.2548 16 84 26.7452 84 40V60H36Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        {/* Seam band */}
        <line
          x1="34"
          y1="60"
          x2="86"
          y2="60"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Subtle ink cross-hatch on dark half */}
        <path
          d="M44 36C44 29.5 48.5 24.5 54 23"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="68"
          y1="28"
          x2="78"
          y2="38"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <line
          x1="64"
          y1="34"
          x2="78"
          y2="48"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <line
          x1="60"
          y1="42"
          x2="74"
          y2="56"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        {/* Bottom soft highlight arc */}
        <path
          d="M45 78V83C45 89.5 49.5 94 55 95.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function MedicineBottleSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 130 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ribbed screw cap */}
      <rect
        x="37"
        y="12"
        width="56"
        height="22"
        rx="4"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      {[44, 51, 58, 65, 72, 79, 86].map((x) => (
        <line
          key={x}
          x1={x}
          y1="14"
          x2={x}
          y2="32"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
      ))}
      {/* Neck */}
      <rect
        x="43"
        y="34"
        width="44"
        height="11"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      {/* Bottle body */}
      <path
        d="M43 45C31 48 24 57 24 69V132C24 139.732 30.268 146 38 146H92C99.732 146 106 139.732 106 132V69C106 57 99 48 87 45H43Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Subtle inner glass tint at base */}
      <path
        d="M25 119H105V131C105 138.732 98.732 145 91 145H39C31.268 145 25 138.732 25 131V119Z"
        fill="currentColor"
        fillOpacity="0.09"
      />
      {/* Shoulder reflection */}
      <path
        d="M33 67C33 60 36.5 55 42 52"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Front label */}
      <rect
        x="32"
        y="68"
        width="66"
        height="48"
        rx="4"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Medical cross */}
      <path
        d="M61 78H69V88H79V96H69V106H61V96H51V88H61V78Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Label bottom rule lines */}
      <line
        x1="41"
        y1="127"
        x2="89"
        y2="127"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      <line
        x1="49"
        y1="134"
        x2="81"
        y2="134"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeOpacity="0.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlisterPackSvg({ className }: SvgProps) {
  const tabletPositions = [
    { cx: 40, cy: 38 },
    { cx: 78, cy: 38 },
    { cx: 40, cy: 76 },
    { cx: 78, cy: 76 },
    { cx: 40, cy: 114 },
    { cx: 78, cy: 114 },
  ];

  return (
    <svg
      viewBox="0 0 118 152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Metallic foil card */}
      <rect
        x="14"
        y="12"
        width="90"
        height="128"
        rx="12"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Inner foil seam */}
      <rect
        x="20"
        y="18"
        width="78"
        height="116"
        rx="8"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        strokeOpacity="0.4"
      />
      {/* 6 tablets with blister rim & score line */}
      {tabletPositions.map((pos) => (
        <g key={`${pos.cx}-${pos.cy}`}>
          <circle
            cx={pos.cx}
            cy={pos.cy}
            r="14"
            fill="var(--background)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx={pos.cx}
            cy={pos.cy}
            r="10"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1={pos.cx - 6}
            y1={pos.cy}
            x2={pos.cx + 6}
            y2={pos.cy}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

export function DropperBottleSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rubber bulb */}
      <path
        d="M50 32V20C50 14.4772 54.4772 10 60 10C65.5228 10 70 14.4772 70 20V32"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Collar ring */}
      <rect
        x="43"
        y="32"
        width="34"
        height="13"
        rx="2"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {[50, 56, 62, 68, 73].map((x) => (
        <line
          key={x}
          x1={x}
          y1="34"
          x2={x}
          y2="43"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.5"
        />
      ))}
      {/* Glass bottle body */}
      <path
        d="M46 45C35 49 27 59 27 72V132C27 139.732 33.268 146 41 146H79C86.732 146 93 139.732 93 132V72C93 59 85 49 74 45H46Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Inner pipette glass tube */}
      <path
        d="M56 46V118L60 129L64 118V46"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Liquid fill level */}
      <path
        d="M28 96C38 92 50 100 60 96C70 92 82 100 92 96V132C92 139.18 86.18 145 79 145H41C33.82 145 28 139.18 28 132V96Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Highlight */}
      <path
        d="M36 74C36 65 39 58 45 54"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Floating droplet accent */}
      <path
        d="M99 56C99 56 105 63.5 105 67.5C105 70.8137 102.314 73.5 99 73.5C95.6863 73.5 93 70.8137 93 67.5C93 63.5 99 56 99 56Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function RxPadSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 128 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Back sheet slightly offset */}
      <rect
        x="22"
        y="16"
        width="88"
        height="124"
        rx="8"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.5"
      />
      {/* Front prescription pad */}
      <rect
        x="16"
        y="22"
        width="88"
        height="124"
        rx="8"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      {/* Top header strip */}
      <path
        d="M16 30C16 25.5817 19.5817 22 24 22H96C100.418 22 104 25.5817 104 30V42H16V30Z"
        fill="currentColor"
        fillOpacity="0.13"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      {/* Top clipboard clip */}
      <rect
        x="46"
        y="14"
        width="28"
        height="14"
        rx="4"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Rx symbol */}
      <text
        x="30"
        y="74"
        fill="currentColor"
        fontSize="26"
        fontWeight="700"
        fontFamily="serif"
      >
        Rx
      </text>
      {/* Ruled lines */}
      {[90, 104, 118].map((y, idx) => (
        <line
          key={y}
          x1="30"
          y1={y}
          x2={idx === 2 ? "74" : "90"}
          y2={y}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
      ))}
      {/* Verification tick stamp */}
      <circle
        cx="84"
        cy="126"
        r="10"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M79.5 126L82.5 129L88.5 123"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThermometerSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-18 70 40)">
        {/* Outer thermometer body */}
        <path
          d="M22 30H108C115.732 30 122 36.268 122 44C122 51.732 115.732 58 108 58H22L10 47V41L22 30Z"
          fill="var(--background)"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Metallic tip */}
        <path
          d="M22 30L10 41V47L22 58V30Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* Digital display window */}
        <rect
          x="44"
          y="37"
          width="46"
          height="14"
          rx="3"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {/* Subtle reading bars */}
        <line
          x1="50"
          y1="44"
          x2="74"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        {/* Power button */}
        <circle
          cx="104"
          cy="44"
          r="5"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

export function CrossAccentSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 3H17V11H25V17H17V25H11V17H3V11H11V3Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RoundTabletSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle
        cx="32"
        cy="32"
        r="17"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line
        x1="18"
        y1="32"
        x2="46"
        y2="32"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M22 22C24.5 19 28 17.5 32 17.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BandageSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 120 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-18 60 34)">
        <rect
          x="12"
          y="16"
          width="96"
          height="36"
          rx="18"
          fill="var(--background)"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="42"
          y="16"
          width="36"
          height="36"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {[24, 32, 88, 96].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="28" r="1.4" fill="currentColor" opacity="0.5" />
            <circle cx={cx} cy="40" r="1.4" fill="currentColor" opacity="0.5" />
          </g>
        ))}
        <circle cx="28" cy="34" r="1.4" fill="currentColor" opacity="0.5" />
        <circle cx="92" cy="34" r="1.4" fill="currentColor" opacity="0.5" />
      </g>
    </svg>
  );
}

export function HeartPulseSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 88 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M44 68C44 68 14 49 14 28C14 18.6112 21.6112 11 31 11C36.8 11 41.9 13.9 44 18.5C46.1 13.9 51.2 11 57 11C66.3888 11 74 18.6112 74 28C74 49 44 68 44 68Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M23 36H34L39 26L45 46L50 32L54 36H65"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MortarCupSvg({ className }: SvgProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Pestle */}
      <path
        d="M66 16L78 24L54 50H42L66 16Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Bowl */}
      <path
        d="M16 48H80L74 62C70 72 60 78 48 78C36 78 26 72 22 62L16 48Z"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Rim */}
      <rect
        x="14"
        y="44"
        width="68"
        height="8"
        rx="4"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      {/* Base */}
      <path
        d="M34 78H62L66 84H30L34 78Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

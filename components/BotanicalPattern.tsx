export default function BotanicalPattern({
  id,
  opacity = 0.16,
}: {
  id: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width="220"
          height="260"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity={opacity}>
            <path d="M20 240 C 30 190 25 150 45 110 C 60 80 55 40 70 10" />
            <path d="M45 110 C 65 100 80 105 95 85" />
            <path d="M45 110 C 30 100 15 102 0 90" />
            <path d="M70 10 C 85 20 95 15 108 25" />
            <ellipse cx="95" cy="83" rx="14" ry="7" transform="rotate(-30 95 83)" />
            <ellipse cx="0" cy="90" rx="14" ry="7" transform="rotate(25 0 90)" />
            <ellipse cx="108" cy="25" rx="12" ry="6" transform="rotate(-15 108 25)" />
            <path d="M180 250 C 190 210 170 190 185 150 C 195 125 180 95 195 60" />
            <path d="M185 150 C 200 140 215 145 225 130" />
            <path d="M185 150 C 170 142 160 148 148 138" />
            <ellipse cx="220" cy="128" rx="13" ry="6.5" transform="rotate(-20 220 128)" />
            <ellipse cx="148" cy="138" rx="13" ry="6.5" transform="rotate(20 148 138)" />
            <circle cx="195" cy="60" r="4.5" />
            <circle cx="70" cy="10" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

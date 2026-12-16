export function UzbekIkatMedallions({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`hidden md:block pointer-events-none select-none absolute top-0 h-full w-[240px] lg:w-[320px] ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      } ${className}`}
    >
      {/* === 1. STEPPED ABRBANDI (IKAT) DIAMOND MEDALLION (Lower-Left / Upper-Right) === */}
      <g transform={side === "left" ? "translate(25, 290)" : "translate(35, 30)"}>
        {/* Outer Stepped Ikat Diamond Silhouette (vertical warp-thread teeth) */}
        <path
          d="M70 0 V14 H84 V28 H98 V42 H112 V56 H126 V70 H140 V94 H126 V108 H112 V122 H98 V136 H84 V150 H70 V164 H56 V150 H42 V136 H28 V122 H14 V108 H0 V94 H-14 V70 H0 V56 H14 V42 H28 V28 H42 V14 H56 V0 Z"
          fill="#E5DAC8"
          fillOpacity="0.65"
        />
        {/* Inner Stepped Cutout */}
        <path
          d="M63 32 V44 H75 V56 H87 V68 H99 V96 H87 V108 H75 V120 H63 V132 H51 V120 H39 V108 H27 V96 H15 V68 H27 V56 H39 V44 H51 V32 Z"
          fill="#FAF6F0"
        />
        {/* Core Diamond Eye */}
        <polygon points="63,62 79,82 63,102 47,82" fill="#DFD2BE" fillOpacity="0.8" />
        <polygon points="63,72 71,82 63,92 55,82" fill="#FAF6F0" />
      </g>

      {/* === 2. QO'CHQORAK (RAM'S HORN) & LATTICE DIAMOND MEDALLION === */}
      <g transform={side === "left" ? "translate(120, 175)" : "translate(125, 130)"}>
        {/* Outer Elongated Lattice Diamond */}
        <polygon
          points="55,0 110,75 55,150 0,75"
          fill="#E8DEC9"
          fillOpacity="0.55"
        />
        <polygon
          points="55,18 96,75 55,132 14,75"
          fill="#FAF6F0"
        />
        {/* Traditional Qo'chqorak Square-Hook Embroidery Lines Inside */}
        <path
          d="M55 30 L84 75 L55 120 L26 75 Z"
          stroke="#D4C5AE"
          strokeWidth="2.5"
        />
        <path
          d="M55 46 L72 75 L55 104 L38 75 Z"
          stroke="#D4C5AE"
          strokeWidth="2"
        />
        {/* Stepped Hook Scrolls on Upper & Lower Vertices */}
        <path
          d="M47 42 H55 V34 M63 42 H55 M47 108 H55 V116 M63 108 H55"
          stroke="#CBB99E"
          strokeWidth="2"
        />
        <polygon points="55,64 63,75 55,86 47,75" fill="#DFD2BE" />
      </g>

      {/* === 3. EDGE-BLEEDING SECONDARY STEPPED IKAT DIAMOND === */}
      <g transform={side === "left" ? "translate(-48, 225)" : "translate(-45, 75)"}>
        <path
          d="M56 0 V12 H68 V24 H80 V36 H92 V48 H104 V68 H92 V80 H80 V92 H68 V104 H56 V116 H44 V104 H32 V92 H20 V80 H8 V68 H-4 V48 H8 V36 H20 V24 H32 V12 H44 V0 Z"
          fill="#E5DAC8"
          fillOpacity="0.5"
        />
        <polygon points="50,36 68,58 50,80 32,58" fill="#FAF6F0" />
      </g>

      {/* === 4. TINY 4-PETAL UZBEK CROSS-STITCH ACCENTS === */}
      <g transform={side === "left" ? "translate(22, 465)" : "translate(28, 185)"} fill="#DFD2BE" fillOpacity="0.8">
        <rect x="6" y="0" width="4" height="4" />
        <rect x="0" y="6" width="4" height="4" />
        <rect x="12" y="6" width="4" height="4" />
        <rect x="6" y="12" width="4" height="4" />
      </g>
      <g transform={side === "left" ? "translate(95, 255)" : "translate(105, 55)"} fill="#DFD2BE" fillOpacity="0.7">
        <rect x="5" y="0" width="3.5" height="3.5" />
        <rect x="0" y="5" width="3.5" height="3.5" />
        <rect x="10" y="5" width="3.5" height="3.5" />
        <rect x="5" y="10" width="3.5" height="3.5" />
      </g>
    </svg>
  );
}

export function ZanjiraDivider() {
  return (
    <div className="w-full overflow-hidden py-1 opacity-30 select-none pointer-events-none" aria-hidden="true">
      <svg className="h-4 w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="uzbek-zanjira" width="32" height="16" patternUnits="userSpaceOnUse">
            <path d="M0 8 L8 1 L16 8 L8 15 Z" fill="none" stroke="#B8A282" strokeWidth="1" />
            <path d="M16 8 L24 1 L32 8 L24 15 Z" fill="none" stroke="#D97706" strokeWidth="1" />
            <circle cx="8" cy="8" r="1.5" fill="#D97706" />
            <circle cx="24" cy="8" r="1.5" fill="#B8A282" />
          </pattern>
        </defs>
        <rect width="100%" height="16" fill="url(#uzbek-zanjira)" />
      </svg>
    </div>
  );
}

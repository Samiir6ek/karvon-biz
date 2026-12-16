export function KarvonLogo({
  className = "",
  light = false,
  iconOnly = false,
  showTagline = false,
}: {
  className?: string;
  light?: boolean;
  iconOnly?: boolean;
  showTagline?: boolean;
}) {
  const columnColor = light ? "#FFFFFF" : "#133B5C";
  const pinstripe = light ? "#133B5C" : "#FAF6F0";
  const trimColor = "#D97706";
  const armContour = light ? "#FFFFFF" : "#133B5C";
  const armSeparation = light ? "#133B5C" : "#FAF6F0";
  const cornerAccent = light ? "#133B5C" : "#FFFFFF";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        {/* Left vertical do‘ppi pillar with faceted crown */}
        <path d="M8 12L17 5L26 12V58H8V12Z" fill={columnColor} />
        {/* Crisp cream inner frame */}
        <path
          d="M10.5 13.2L17 8L23.5 13.2V55.5H10.5V13.2Z"
          stroke={pinstripe}
          strokeWidth="1.2"
        />
        {/* Saffron gold inner embroidery trim */}
        <rect x="12" y="14.5" width="10" height="39.5" stroke={trimColor} strokeWidth="0.9" />

        {/* Top & bottom geometric corner motifs */}
        <path
          d="M12.5 18H15.5V15.5M21.5 18H18.5V15.5"
          stroke={cornerAccent}
          strokeWidth="1.1"
        />
        <path
          d="M12.5 50.5H15.5V53M21.5 50.5H18.5V53"
          stroke={cornerAccent}
          strokeWidth="1.1"
        />

        {/* Center bodom / almond motif */}
        <path
          d="M17 22.5C20.5 26 21.5 31.5 20.5 36.5C19.6 40.5 17.5 43.5 15.2 44.5C13.5 43 13 39.5 14 35.5C15 31.5 13.8 27 17 22.5Z"
          fill="#9E2A2B"
          stroke={pinstripe}
          strokeWidth="1.3"
        />
        {/* Inner saffron gold drop inside bodom */}
        <path
          d="M17 27.5C18.7 29.8 19.2 33.2 18.4 36.2C17.8 38.4 16.6 40 15.6 40.5C15 39.4 15 37.3 15.6 34.8C16.2 32.3 15.6 29.8 17 27.5Z"
          fill="#D97706"
        />

        {/* Upper right sweeping wing */}
        <path
          d="M26 31.5C32.5 24 41.5 14.5 55 11.5C50 20.5 42.5 28.5 31.5 33.5L26 31.5Z"
          fill="#9E2A2B"
          stroke={armContour}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M28.5 31.2C34.5 24.5 42 17.2 51.2 14.2"
          stroke={armSeparation}
          strokeWidth="1.1"
          strokeDasharray="2 1.8"
          strokeLinecap="round"
        />

        {/* Lower right sweeping wing */}
        <path
          d="M26 34.5L31.5 32.5C42.5 37.5 50 45.5 55 54.5C41.5 51.5 32.5 42 26 34.5Z"
          fill="#9E2A2B"
          stroke={armContour}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M28.5 34.8C34.5 41.5 42 48.8 51.2 51.8"
          stroke={armSeparation}
          strokeWidth="1.1"
          strokeDasharray="2 1.8"
          strokeLinecap="round"
        />
      </svg>
      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-heading text-xl font-bold tracking-tight ${
              light ? "text-white" : "text-(--color-slate)"
            }`}
          >
            karvon
          </span>
          {showTagline && (
            <span
              className={`mt-0.5 text-[10px] font-medium ${
                light ? "text-white/70" : "text-(--color-slate)/60"
              }`}
            >
              Xalqaro biznes ta’limi platformasi
            </span>
          )}
        </div>
      )}
    </div>
  );
}

const FlowLogo = ({ className = "", height = 32 }: { className?: string; height?: number }) => {
  const scale = height / 40;
  const width = 140 * scale;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 140 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="hoopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(330, 90%, 55%)" />
          <stop offset="50%" stopColor="hsl(310, 85%, 50%)" />
          <stop offset="100%" stopColor="hsl(290, 80%, 55%)" />
        </linearGradient>
      </defs>

      {/* F - thin and flowy */}
      <text
        x="0"
        y="32"
        fontFamily="'Georgia', serif"
        fontSize="34"
        fontWeight="200"
        fontStyle="italic"
        fill="currentColor"
        letterSpacing="-1"
      >
        F
      </text>

      {/* L - thin and flowy */}
      <text
        x="22"
        y="32"
        fontFamily="'Georgia', serif"
        fontSize="34"
        fontWeight="200"
        fontStyle="italic"
        fill="currentColor"
        letterSpacing="-1"
      >
        L
      </text>

      {/* O - bold hula hoop ring */}
      <circle
        cx="68"
        cy="21"
        r="14"
        stroke="url(#hoopGradient)"
        strokeWidth="4.5"
        fill="none"
      />
      {/* Small highlight on the hoop for glossy effect */}
      <ellipse
        cx="60"
        cy="13"
        rx="4"
        ry="2"
        fill="white"
        opacity="0.35"
      />

      {/* W - thin and flowy */}
      <text
        x="88"
        y="32"
        fontFamily="'Georgia', serif"
        fontSize="34"
        fontWeight="200"
        fontStyle="italic"
        fill="currentColor"
        letterSpacing="-1"
      >
        W
      </text>
    </svg>
  );
};

export default FlowLogo;

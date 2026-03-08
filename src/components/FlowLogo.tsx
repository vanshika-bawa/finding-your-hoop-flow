const FlowLogo = ({ className = "", height = 32 }: { className?: string; height?: number }) => {
  const scale = height / 40;
  const width = 120 * scale;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 40"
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
        <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(330, 85%, 60%)" />
          <stop offset="100%" stopColor="hsl(280, 75%, 60%)" />
        </linearGradient>
      </defs>

      {/* F */}
      <text
        x="5"
        y="31"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="32"
        fontWeight="300"
        fill="url(#textGradient)"
        textAnchor="middle"
      >
        F
      </text>

      {/* L */}
      <text
        x="27"
        y="31"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="32"
        fontWeight="300"
        fill="url(#textGradient)"
        textAnchor="middle"
      >
        L
      </text>

      {/* O - bold hula hoop ring */}
      <circle
        cx="52"
        cy="20"
        r="13"
        stroke="url(#hoopGradient)"
        strokeWidth="4.5"
        fill="none"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 52 20"
          to="360 52 20"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      <ellipse
        cx="45"
        cy="13"
        rx="4"
        ry="1.5"
        fill="white"
        opacity="0.3"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 52 20"
          to="360 52 20"
          dur="4s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* W */}
      <text
        x="82"
        y="31"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="32"
        fontWeight="300"
        fill="url(#textGradient)"
        textAnchor="middle"
      >
        W
      </text>
    </svg>
  );
};

export default FlowLogo;

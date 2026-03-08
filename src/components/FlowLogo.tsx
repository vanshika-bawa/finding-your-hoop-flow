const FlowLogo = ({ className = "", height = 32 }: { className?: string; height?: number }) => {
  const scale = height / 32;
  const width = 88 * scale;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 88 32"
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
        x="8"
        y="25"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="26"
        fontWeight="300"
        fill="url(#textGradient)"
        textAnchor="middle"
      >
        F
      </text>

      {/* L */}
      <text
        x="24"
        y="25"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="26"
        fontWeight="300"
        fill="url(#textGradient)"
        textAnchor="middle"
      >
        L
      </text>

      {/* O - hula hoop ring */}
      <circle
        cx="43"
        cy="16"
        r="10"
        stroke="url(#hoopGradient)"
        strokeWidth="3.5"
        fill="none"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 43 16"
          to="360 43 16"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      <ellipse
        cx="37"
        cy="10"
        rx="3"
        ry="1"
        fill="white"
        opacity="0.25"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 43 16"
          to="360 43 16"
          dur="4s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* W */}
      <text
        x="66"
        y="25"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="26"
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

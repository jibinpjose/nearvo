import React from "react";

interface NearvoLogoProps {
  variant?: "light" | "dark" | "icon";
  size?: number;
  showTagline?: boolean;
  animated?: boolean;
}

export function NearvoLogo({
  variant = "light",
  size = 38,
  showTagline = false,
  animated = true,
}: NearvoLogoProps) {
  const isDark = variant === "dark";
  const textColor = isDark ? "#FFFFFF" : "#040D33";

  const PinMark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={animated ? "nearvo-pin-drop shrink-0" : "shrink-0"}
      aria-label="Nearvo Pin Logo"
    >
      <defs>
        <linearGradient id="nearvoPinGrad" x1="20" y1="10" x2="80" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB100" />
          <stop offset="35%" stopColor="#FF6B00" />
          <stop offset="70%" stopColor="#FF007A" />
          <stop offset="100%" stopColor="#8200D4" />
        </linearGradient>
      </defs>

      {/* Left burst rays (Lime Green #77C500 & Bright Blue #0077FF) */}
      <line
        x1="13" y1="36" x2="23" y2="40"
        stroke="#77C500" strokeWidth="5.5" strokeLinecap="round"
        className={animated ? "nearvo-ray-pulse" : ""}
      />
      <line
        x1="10" y1="49" x2="21" y2="48"
        stroke="#0077FF" strokeWidth="5.5" strokeLinecap="round"
        className={animated ? "nearvo-ray-pulse" : ""}
      />

      {/* Right burst rays (Sunset Orange #FF6B00 & Vibrant Magenta #FF007A) */}
      <line
        x1="87" y1="36" x2="77" y2="40"
        stroke="#FF6B00" strokeWidth="5.5" strokeLinecap="round"
        className={animated ? "nearvo-ray-pulse" : ""}
      />
      <line
        x1="90" y1="49" x2="79" y2="48"
        stroke="#FF007A" strokeWidth="5.5" strokeLinecap="round"
        className={animated ? "nearvo-ray-pulse" : ""}
      />

      {/* Location Pin Body */}
      <path
        d="M50 14C34.536 14 22 26.536 22 42C22 61.5 50 83 50 83C50 83 78 61.5 78 42C78 26.536 65.464 14 50 14Z"
        fill="url(#nearvoPinGrad)"
      />

      {/* Bold Geometric White "N" inside Pin */}
      <path
        d="M38 56V32H44.5L56 48.2V32H62V56H55.8L44 39.6V56H38Z"
        fill="#FFFFFF"
      />

      {/* Bottom Electric Purple Dot */}
      <circle cx="50" cy="91" r="4.8" fill="#8200D4" />
    </svg>
  );

  if (variant === "icon") {
    return PinMark;
  }

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {PinMark}
      <div className="flex flex-col leading-none">
        <span
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: textColor }}
        >
          Near
          <span className="text-magenta">v</span>
          <span className="text-sunsetOrange">o</span>
        </span>
        {showTagline && (
          <span
            className="text-[10px] font-medium mt-0.5 tracking-wide"
            style={{ color: isDark ? "#CBD5E1" : "#475569" }}
          >
            Everything Nearby.{" "}
            <span className="text-magenta font-semibold">All in One Place.</span>
          </span>
        )}
      </div>
    </div>
  );
}

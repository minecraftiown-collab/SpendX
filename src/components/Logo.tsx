import React from "react";

interface LogoProps {
  className?: string;
  variant?: "full" | "icon" | "full-tagline";
  light?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  variant = "full-tagline",
  light = false,
  size = "md",
}) => {
  const textColor = light ? "text-white" : "text-[#1E152A]";
  const secondaryColor = light ? "text-purple-200" : "text-purple-600";
  const separatorColor = light ? "bg-white/30" : "bg-purple-300";

  // Size mapping
  const sizeClasses = {
    sm: "h-8",
    md: "h-11",
    lg: "h-16",
    xl: "h-24",
  };

  return (
    <div className={`flex flex-col items-start ${className}`} id="spendx-logo-container">
      <div className="flex items-center gap-3">
        {/* Icon Part */}
        <svg
          viewBox="0 0 100 100"
          className={`${sizeClasses[size]} w-auto aspect-square`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Sweeping Crescent */}
          <path
            d="M20,65 C20,78 35,82 58,80 C48,76 38,68 35,55"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            className={light ? "text-white" : "text-purple-600"}
          />
          
          {/* Bar 1 (Short) */}
          <rect
            x="38"
            y="52"
            width="10"
            height="23"
            rx="2"
            fill="currentColor"
            className={light ? "fill-white/80" : "fill-[#1E152A]/80"}
          />
          
          {/* Bar 2 (Medium) */}
          <rect
            x="52"
            y="36"
            width="10"
            height="39"
            rx="2"
            fill="currentColor"
            className={light ? "fill-white/90" : "fill-[#1E152A]/95"}
          />
          
          {/* Bar 3 (Tall + Arrow) */}
          <rect
            x="66"
            y="25"
            width="10"
            height="50"
            rx="2"
            fill="currentColor"
            className={light ? "fill-white" : "fill-purple-600"}
          />
          
          {/* Arrow Tip */}
          <path
            d="M60,28 L71,15 L82,28 Z"
            fill="currentColor"
            className={light ? "fill-white" : "fill-purple-600"}
          />
        </svg>

        {variant !== "icon" && (
          <>
            {/* Vertical Separator */}
            <div className={`w-[2px] h-8 rounded-full ${separatorColor}`} />

            {/* Logo Text */}
            <span
              className={`font-sans font-extrabold tracking-widest text-xl md:text-2xl ${textColor}`}
              style={{ letterSpacing: "0.15em" }}
            >
              SPENDX
            </span>
          </>
        )}
      </div>

      {variant === "full-tagline" && (
        <div className="pl-14 -mt-1 flex flex-col">
          <span
            className={`font-sans text-[9px] tracking-widest uppercase font-medium ${secondaryColor}`}
            style={{ letterSpacing: "0.1em" }}
          >
            a KHERDE GROUP Pvt. Ltd. Company
          </span>
        </div>
      )}
    </div>
  );
};

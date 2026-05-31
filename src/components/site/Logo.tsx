import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  variant?: "dark" | "light" | "burnt";
}

export function Logo({ className = "", iconOnly = false, variant = "light" }: LogoProps) {
  // Determine color classes based on variant
  const strokeColor = 
    variant === "dark" 
      ? "stroke-bean" 
      : variant === "burnt" 
      ? "stroke-burnt" 
      : "stroke-cream";
      
  const fillColor = 
    variant === "dark" 
      ? "fill-bean" 
      : variant === "burnt" 
      ? "fill-burnt" 
      : "fill-cream";

  const textColor = 
    variant === "dark" 
      ? "text-bean" 
      : variant === "burnt" 
      ? "text-burnt" 
      : "text-cream";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Replicated Bean-in-Cup Logo SVG */}
      <svg
        viewBox="0 0 100 100"
        className={`w-10 h-10 ${strokeColor} ${fillColor}`}
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Saucer line at the very bottom */}
        <path d="M 22 75 A 32 20 0 0 0 78 75" strokeWidth="4" fill="none" />
        
        {/* Coffee Cup Outline */}
        <path d="M 26 42 A 24 24 0 0 0 74 42" strokeWidth="4.5" fill="none" />
        
        {/* Horizontal lip lines on the left and right of the bean */}
        <line x1="26" y1="42" x2="38" y2="42" strokeWidth="4.5" />
        <line x1="62" y1="42" x2="74" y2="42" strokeWidth="4.5" />

        {/* Cup Handle */}
        <path d="M 74 45 C 84 45, 87 48, 87 53 C 87 58, 83 61, 71 61" strokeWidth="4" fill="none" />

        {/* Coffee Bean - Left half */}
        <path
          d="M 50 22 C 38 28, 38 56, 50 62 C 45 55, 45 35, 50 22 Z"
          strokeWidth="3.5"
          className={fillColor}
        />
        {/* Coffee Bean - Right half */}
        <path
          d="M 50 22 C 62 28, 62 56, 50 62 C 55 55, 55 35, 50 22 Z"
          strokeWidth="3.5"
          className={fillColor}
        />
        {/* Coffee Bean center division crease (wavy split) */}
        <path
          d="M 50 22 Q 47 32, 53 42 T 50 62"
          strokeWidth="2.5"
          fill="none"
          className={strokeColor}
        />
      </svg>

      {!iconOnly && (
        <span className={`font-display text-lg md:text-xl tracking-wider uppercase font-semibold ${textColor}`}>
          Hashtag Browns
        </span>
      )}
    </div>
  );
}

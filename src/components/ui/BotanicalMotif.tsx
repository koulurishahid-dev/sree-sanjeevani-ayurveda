import React from "react";

interface BotanicalMotifProps {
  variant?: "mandala" | "leaf";
  className?: string;
}

export default function BotanicalMotif({
  variant = "mandala",
  className = "w-64 h-64 text-turmeric-400/15",
}: BotanicalMotifProps) {
  if (variant === "leaf") {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M20 100C20 55 55 20 100 20C100 65 65 100 20 100Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M20 100C45 75 72 48 100 20"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M42 78C40 62 45 50 56 42M62 58C74 56 84 48 90 38"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="32" stroke="currentColor" strokeWidth="1" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 12C112 36 112 52 100 68C88 52 88 36 100 12Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

import React from "react";

interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function BrandMark({
  variant = "dark",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const colorClass = variant === "light" ? "text-cream" : "text-forest";
  const sizeClass =
    size === "sm"
      ? "text-lg tracking-[0.26em]"
      : size === "md"
      ? "text-xl tracking-[0.28em]"
      : size === "lg"
      ? "text-3xl tracking-[0.3em]"
      : "text-5xl md:text-6xl tracking-[0.32em]";

  return (
    <span
      className={`inline-block font-sans font-medium uppercase select-none ${colorClass} ${sizeClass} ${className}`}
    >
      VERDÉA
    </span>
  );
}

export function MonogramMark({
  variant = "dark",
  className = "w-8 h-8",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const stroke = variant === "light" ? "#F4F3E9" : "#23351F";
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" stroke={stroke} strokeWidth="1" />
      <path
        d="M12.5 13L20 28.5L27.5 13"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

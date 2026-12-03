"use client";

import React from "react";
import { Product } from "@/types";

interface ProductVisualProps {
  variant: Product["packagingVariant"];
  name: string;
  size: string;
  view?: "primary" | "hover" | "texture";
  className?: string;
}

export function ProductVisual({
  variant,
  name,
  size,
  view = "primary",
  className = "",
}: ProductVisualProps) {
  const bgClass =
    view === "hover"
      ? "bg-[#E8E6D9]"
      : view === "texture"
      ? "bg-[#DDE2D2]"
      : "bg-[#ECEAE0]";

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${bgClass} ${className}`}
      role="img"
      aria-label={`${name} — ${size} packaging`}
    >
      {/* Subtle natural directional sunlight & botanical shadow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            view === "hover"
              ? "radial-gradient(circle at 70% 25%, rgba(255,255,255,0.65) 0%, rgba(195,205,181,0.2) 60%, rgba(35,53,31,0.06) 100%)"
              : "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.7) 0%, rgba(244,243,233,0.2) 55%, rgba(35,53,31,0.05) 100%)",
        }}
      />

      {/* Limestone pedestal hint */}
      <div className="absolute bottom-0 inset-x-0 h-[18%] bg-gradient-to-t from-[#DCD9CC]/70 to-transparent pointer-events-none" />

      {/* Packaging Silhouette */}
      <div className="relative z-10 flex items-center justify-center w-3/4 h-3/4 transition-transform duration-700 ease-out">
        {variant === "tube-sage" && (
          <svg viewBox="0 0 220 300" className="w-full h-full drop-shadow-[0_18px_28px_rgba(35,53,31,0.14)]">
            {/* Soft sage tube */}
            <path
              d="M65 36 L155 36 L142 238 L78 238 Z"
              fill="#C3CDB5"
              stroke="#AEB99E"
              strokeWidth="1"
            />
            {/* Top crimp */}
            <rect x="65" y="28" width="90" height="10" rx="2" fill="#B5C1A5" />
            {/* Flip cap */}
            <rect x="82" y="238" width="56" height="28" rx="4" fill="#A9B698" />
            {/* Typography */}
            <text x="110" y="92" textAnchor="middle" fill="#23351F" fontSize="11" letterSpacing="4" fontWeight="600">
              VERDÉA
            </text>
            <line x1="86" y1="104" x2="134" y2="104" stroke="#23351F" strokeWidth="0.6" opacity="0.5" />
            <text x="110" y="132" textAnchor="middle" fill="#23351F" fontSize="8" letterSpacing="1.5" fontWeight="500">
              PURE BOTANICAL
            </text>
            <text x="110" y="144" textAnchor="middle" fill="#23351F" fontSize="8" letterSpacing="1.5" fontWeight="500">
              CLEANSER
            </text>
            <text x="110" y="210" textAnchor="middle" fill="#23351F" fontSize="7" letterSpacing="1" opacity="0.7">
              120 ml
            </text>
          </svg>
        )}

        {variant === "dropper-olive" && (
          <svg viewBox="0 0 220 300" className="w-full h-full drop-shadow-[0_18px_28px_rgba(35,53,31,0.16)]">
            {/* Dropper bulb */}
            <path d="M98 34 C98 20, 122 20, 122 34 L122 58 L98 58 Z" fill="#F4F3E9" />
            {/* Collar */}
            <rect x="92" y="58" width="36" height="16" rx="2" fill="#788863" />
            {/* Olive glass bottle */}
            <rect x="68" y="74" width="84" height="190" rx="14" fill="#4B5939" />
            <rect x="74" y="80" width="12" height="176" rx="6" fill="#FFFFFF" opacity="0.12" />
            {/* Ivory wrap label */}
            <rect x="68" y="114" width="84" height="114" fill="#F4F3E9" />
            <text x="110" y="142" textAnchor="middle" fill="#23351F" fontSize="10.5" letterSpacing="3.5" fontWeight="600">
              VERDÉA
            </text>
            <text x="110" y="170" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              DAILY GLOW
            </text>
            <text x="110" y="182" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              SERUM
            </text>
            <text x="110" y="214" textAnchor="middle" fill="#4B5939" fontSize="7" letterSpacing="1">
              30 ml
            </text>
          </svg>
        )}

        {variant === "jar-sage" && (
          <svg viewBox="0 0 220 300" className="w-full h-full drop-shadow-[0_18px_28px_rgba(35,53,31,0.14)]">
            {/* Warm ivory lid */}
            <rect x="52" y="110" width="116" height="28" rx="6" fill="#F4F3E9" stroke="#E2DFD0" strokeWidth="1" />
            {/* Frosted sage jar */}
            <rect x="46" y="138" width="128" height="110" rx="14" fill="#C3CDB5" />
            <rect x="54" y="146" width="14" height="94" rx="7" fill="#FFFFFF" opacity="0.22" />
            {/* Typography */}
            <text x="110" y="178" textAnchor="middle" fill="#23351F" fontSize="10.5" letterSpacing="3.5" fontWeight="600">
              VERDÉA
            </text>
            <text x="110" y="202" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              CLOUD HYDRATION
            </text>
            <text x="110" y="214" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              CREAM
            </text>
            <text x="110" y="234" textAnchor="middle" fill="#23351F" fontSize="7" letterSpacing="1" opacity="0.7">
              50 ml
            </text>
          </svg>
        )}

        {variant === "tube-cream" && (
          <svg viewBox="0 0 220 300" className="w-full h-full drop-shadow-[0_18px_28px_rgba(35,53,31,0.12)]">
            {/* Warm ivory tube */}
            <path
              d="M68 42 L152 42 L140 238 L80 238 Z"
              fill="#F4F3E9"
              stroke="#E0DDD0"
              strokeWidth="1"
            />
            <rect x="68" y="34" width="84" height="9" rx="2" fill="#EAE7DA" />
            <rect x="84" y="238" width="52" height="26" rx="4" fill="#E3E0D2" />
            <text x="110" y="96" textAnchor="middle" fill="#4B5939" fontSize="11" letterSpacing="4" fontWeight="600">
              VERDÉA
            </text>
            <line x1="88" y1="108" x2="132" y2="108" stroke="#4B5939" strokeWidth="0.6" opacity="0.5" />
            <text x="110" y="136" textAnchor="middle" fill="#4B5939" fontSize="8" letterSpacing="1.5" fontWeight="500">
              DAILY SUN VEIL
            </text>
            <text x="110" y="210" textAnchor="middle" fill="#4B5939" fontSize="7" letterSpacing="1" opacity="0.75">
              50 ml
            </text>
          </svg>
        )}

        {variant === "dropper-forest" && (
          <svg viewBox="0 0 220 300" className="w-full h-full drop-shadow-[0_18px_28px_rgba(35,53,31,0.18)]">
            {/* Dark forest dropper */}
            <path d="M98 34 C98 20, 122 20, 122 34 L122 58 L98 58 Z" fill="#23351F" />
            <rect x="92" y="58" width="36" height="16" rx="2" fill="#4B5939" />
            <rect x="68" y="74" width="84" height="190" rx="14" fill="#23351F" />
            <rect x="74" y="80" width="12" height="176" rx="6" fill="#FFFFFF" opacity="0.1" />
            <rect x="68" y="114" width="84" height="114" fill="#F4F3E9" />
            <text x="110" y="142" textAnchor="middle" fill="#23351F" fontSize="10.5" letterSpacing="3.5" fontWeight="600">
              VERDÉA
            </text>
            <text x="110" y="170" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              NIGHT RENEWAL
            </text>
            <text x="110" y="182" textAnchor="middle" fill="#23351F" fontSize="7.5" letterSpacing="1.4" fontWeight="500">
              OIL
            </text>
            <text x="110" y="214" textAnchor="middle" fill="#4B5939" fontSize="7" letterSpacing="1">
              30 ml
            </text>
          </svg>
        )}

        {variant === "box-set" && (
          <svg viewBox="0 0 240 300" className="w-full h-full drop-shadow-[0_20px_30px_rgba(35,53,31,0.14)]">
            {/* Sage & ivory presentation box */}
            <rect x="34" y="64" width="172" height="184" rx="4" fill="#C3CDB5" />
            <rect x="34" y="64" width="172" height="58" rx="4" fill="#F4F3E9" stroke="#E0DDD0" strokeWidth="1" />
            <text x="120" y="98" textAnchor="middle" fill="#23351F" fontSize="12" letterSpacing="4" fontWeight="600">
              VERDÉA
            </text>
            <text x="120" y="168" textAnchor="middle" fill="#23351F" fontSize="8.5" letterSpacing="2" fontWeight="500">
              THE DAILY RITUAL SET
            </text>
            <text x="120" y="188" textAnchor="middle" fill="#23351F" fontSize="7" letterSpacing="1" opacity="0.75">
              CLEANSER · SERUM · CREAM
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}

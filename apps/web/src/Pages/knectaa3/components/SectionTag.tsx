import type { ReactNode } from "react";
import { Box } from "@mantine/core";

export function SectionTag({
  children,
  dark = false, // true when the section has a dark (indigo) background
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  const accent = dark
    ? "var(--marigold-light, #FFC95C)"
    : "var(--stamp, #B5462B)";

  return (
    <Box
      component="span"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 10,
        width: "fit-content",
        margin: "0 auto 14px",
        padding: "7px 18px 7px 14px",
        borderRadius: 999,
        overflow: "hidden",
        color: accent,
        background: `color-mix(in srgb, ${accent} 10%, transparent)`,
        border: `1px solid color-mix(in srgb, ${accent} 35%, transparent)`,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        fontFamily: '"IBM Plex Mono", monospace',
        fontSize: "0.72rem",
        fontWeight: 500,
        letterSpacing: 2.5,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = `0 8px 22px color-mix(in srgb, ${accent} 28%, transparent)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <style>{`
        @keyframes sectionTagPing {
          0%   { transform: scale(1);   opacity: 0.7; }
          100% { transform: scale(3.2); opacity: 0; }
        }
        @keyframes sectionTagSweep {
          0%, 55% { transform: translateX(-120%) skewX(-20deg); }
          100%    { transform: translateX(320%)  skewX(-20deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .section-tag-anim { animation: none !important; }
        }
      `}</style>

      {/* live dot with an expanding ping ring */}
      <span
        aria-hidden
        style={{ position: "relative", width: 8, height: 8, flexShrink: 0 }}
      >
        <span
          className="section-tag-anim"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: accent,
            animation: "sectionTagPing 1.8s ease-out infinite",
          }}
        />
        <span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: accent,
          }}
        />
      </span>

      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>

      {/* light sweep across the pill */}
      <span
        aria-hidden
        className="section-tag-anim"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "35%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
          animation: "sectionTagSweep 4.5s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
    </Box>
  );
}
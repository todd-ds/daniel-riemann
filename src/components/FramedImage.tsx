import type { CSSProperties } from "react";

/** Muted rose used for the accent dashes, numbers and rules. */
export const ACCENT = "#c23a6c";

/** Navy used for every image frame hairline (see --navy in styles.css). */
export const FRAME_NAVY = "var(--navy)";

/** Pushes a hairline frame outside the element it wraps. */
export const outsideFrame: CSSProperties = {
  left: -16,
  top: -16,
  width: "calc(100% + 32px)",
  height: "calc(100% + 32px)",
};

/**
 * Animated hairline frame: a fine grey border with a short pink line that
 * travels around it, or a whole hairline that breathes between two colours.
 */
export function TraceFrame({
  style,
  fill = "none",
  delay = 0,
  variant = "trace",
  accent,
  base,
}: {
  style: CSSProperties;
  fill?: string;
  delay?: number;
  /** "trace" = pink dash travelling clockwise; "glow" = whole hairline fades to rose and back. */
  variant?: "trace" | "glow";
  /** Overrides the colour the "glow" hairline breathes towards. */
  accent?: string | undefined;
  /** Overrides the resting colour the "glow" hairline breathes back to. */
  base?: string | undefined;
}) {
  if (variant === "glow") {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute overflow-visible"
        style={style}
      >
        <rect
          className="dr-glow"
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill={fill}
          strokeWidth="1"
          style={
            {
              animationDelay: `${delay}s`,
              "--dr-glow-accent": accent ?? FRAME_NAVY,
              ...(base ? { "--dr-glow-base": base } : null),
            } as CSSProperties
          }
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute overflow-visible" style={style}>
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        pathLength={100}
        fill={fill}
        stroke="#e4e6ea"
        strokeWidth="1"
      />
      <rect
        className="dr-trace"
        x="0"
        y="0"
        width="100%"
        height="100%"
        pathLength={100}
        fill="none"
        strokeWidth="1.5"
        strokeDasharray="12 88"
        style={{ animationDelay: `${delay}s`, stroke: FRAME_NAVY }}
      />
    </svg>
  );
}

/** A soft band of light that travels left to right across an image. */
export function Shimmer({
  delay = 0,
  width = "13%",
  alpha = 0.2,
}: {
  delay?: number;
  width?: string;
  alpha?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="dr-sweep pointer-events-none absolute -bottom-[10%] -top-[10%] left-0 skew-x-[-20deg] mix-blend-screen"
      style={{
        width,
        background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${alpha}) 50%, rgba(255,255,255,0) 100%)`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export function FramedImage({
  src,
  alt,
  delay,
  shimmerDelay = 0,
  shimmer = true,
  frame = true,
  frameVariant = "trace",
  frameAccent,
  frameBase,
  objectPosition = "50% 50%",
}: {
  src: string;
  alt: string;
  delay: number;
  shimmerDelay?: number;
  shimmer?: boolean;
  frame?: boolean;
  frameVariant?: "trace" | "glow";
  frameAccent?: string | undefined;
  frameBase?: string | undefined;
  objectPosition?: string;
}) {
  return (
    <div className="relative">
      {frame ? (
        <TraceFrame
          style={outsideFrame}
          delay={delay}
          variant={frameVariant}
          accent={frameAccent}
          base={frameBase}
        />
      ) : null}
      <div className="relative overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="relative block aspect-[4/5] w-full object-cover"
          style={{ objectPosition }}
        />
        {shimmer ? <Shimmer delay={shimmerDelay} /> : null}
      </div>
    </div>
  );
}

export function Sparkle({
  left,
  top,
  size,
  delay,
}: {
  left: string;
  top: string;
  size: number;
  delay: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="dr-twinkle absolute"
      style={{ left, top, width: size, height: size, animationDelay: `${delay}s` }}
    >
      <path
        d="M12 0 L13.4 10.6 L24 12 L13.4 13.4 L12 24 L10.6 13.4 L0 12 L10.6 10.6 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

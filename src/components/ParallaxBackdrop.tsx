import { useEffect, useRef } from "react";

/**
 * Full-bleed image behind a section that drifts slowly as the page scrolls,
 * so the band reads as a window rather than a flat wash.
 */
export function ParallaxBackdrop({
  src,
  opacity = 0.1,
  strength = 90,
}: {
  src: string;
  opacity?: number;
  /** Vertical travel in pixels, split either side of centre. */
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const layer = layerRef.current;
    if (!wrap || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -1 when the band is just below the fold, +1 once it has passed the top.
      const raw = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const progress = Math.max(-1, Math.min(1, raw));
      layer.style.transform = `translate3d(0, ${(progress * strength).toFixed(2)}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [strength]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        ref={layerRef}
        className="absolute -top-[30%] -bottom-[30%] left-0 right-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${src})`,
          opacity,
          willChange: "transform",
        }}
      />
    </div>
  );
}

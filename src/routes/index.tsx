import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { ParallaxBackdrop } from "@/components/ParallaxBackdrop";

// Images live in /public/images (served from the site root).
const IMG = {
  // Transparent cut-out of Daniel (no background), so he sits directly on the hero.
  heroCutout: "https://files.leadconnectorhq.com/file/6b233a975420d791db7bcf73/daniel700x652.webp",
  heroBackdrop:
    "https://files.leadconnectorhq.com/file/6b2312016d7ec56cae2cfe70/background-hero-diamonds.webp",
  gemsRow:
    "https://files.leadconnectorhq.com/file/6b232009f9bff889243df2a4/daniel-riemann-pink-diamonds.webp",
  danielFull: "/images/daniel-full.jpg",
  danielOutdoor: "/images/daniel-outdoor.jpg",
  redRadiant: "/images/red-radiant.jpg",
  argyleBackdrop:
    "https://files.leadconnectorhq.com/file/6b20ccad924ea573a0e120bc/photo-2026-06-26-13-58-05.jpeg",
};

const ACCENT = "#c23a6c";
const NAVY = "#2d3b60";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniel Riemann · Pink Diamond Specialist" },
      {
        name: "description",
        content:
          "Daniel Riemann, Pink Diamond Specialist. Specialising in Pink, Blue, and Red Diamonds from the Argyle Mine in Kununurra, Western Australia.",
      },
      { property: "og:title", content: "Daniel Riemann · Pink Diamond Specialist" },
      {
        property: "og:description",
        content:
          "Specialising in Pink, Blue, and Red Diamonds from the Argyle Mine in Kununurra, Western Australia.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG.heroBackdrop },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.heroBackdrop },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Tenor+Sans&display=swap",
      },
    ],
  }),
  component: IndexPage,
});

/* ---------- Small building blocks ---------- */

const container = "mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-16";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 text-[12px] font-normal uppercase tracking-[0.3em]" style={{ color: ACCENT }}>
      {children}
    </p>
  );
}

function Accent({ children, color = ACCENT }: { children: ReactNode; color?: string }) {
  return (
    <em className="italic" style={{ color }}>
      {children}
    </em>
  );
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

const buttonBase =
  "inline-flex min-h-14 items-center gap-3.5 px-8 text-[13px] font-normal uppercase tracking-[0.24em] no-underline transition-colors";

/**
 * Animated hairline frame: a fine grey border with a short pink line that
 * travels around it. `inset` pushes the frame outside the element it wraps.
 */
function TraceFrame({
  style,
  fill = "none",
  delay = 0,
  variant = "trace",
}: {
  style: CSSProperties;
  fill?: string;
  delay?: number;
  /** "trace" = pink dash travelling clockwise; "glow" = whole hairline fades to rose and back. */
  variant?: "trace" | "glow";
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
          style={{ animationDelay: `${delay}s` }}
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
        stroke={ACCENT}
        strokeWidth="1.5"
        strokeDasharray="12 88"
        style={{ animationDelay: `${delay}s` }}
      />
    </svg>
  );
}

const outsideFrame: CSSProperties = {
  left: -16,
  top: -16,
  width: "calc(100% + 32px)",
  height: "calc(100% + 32px)",
};

/** A soft band of light that travels left to right across an image. */
function Shimmer({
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

function FramedImage({
  src,
  alt,
  delay,
  shimmerDelay = 0,
  shimmer = true,
  frame = true,
  frameVariant = "trace",
  objectPosition = "50% 50%",
}: {
  src: string;
  alt: string;
  delay: number;
  shimmerDelay?: number;
  shimmer?: boolean;
  frame?: boolean;
  frameVariant?: "trace" | "glow";
  objectPosition?: string;
}) {
  return (
    <div className="relative">
      {frame ? <TraceFrame style={outsideFrame} delay={delay} variant={frameVariant} /> : null}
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

function Sparkle({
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

function ServiceRow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-6 border-b border-[#ebebeb] py-4">
      <span className="min-w-6 text-[12px] tracking-[0.2em]" style={{ color: ACCENT }}>
        {n}
      </span>
      <span className="dr-display text-[19px] text-[#1f2533]">{children}</span>
    </li>
  );
}

function Stat({ value, label, divider }: { value: string; label: string; divider?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-3 px-6 py-14 text-center ${divider ? "sm:border-l sm:border-[#ebebeb]" : ""}`}
    >
      <p className="dr-display m-0 text-[48px] leading-none" style={{ color: NAVY }}>
        {value}
      </p>
      <p className="m-0 text-[12px] font-normal uppercase tracking-[0.22em] text-[#4a5163]">
        {label}
      </p>
    </div>
  );
}

const clientTypes = [
  "Private Individuals",
  "Mum and Dad Investors",
  "SMSF Trustees",
  "Corporate Entity Directors",
  "High Net Worth Clients",
];

/* ---------- Page ---------- */

function IndexPage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-white font-light text-[#1f2533]"
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      {/* Sticky nav */}
      <header className="sticky top-0 z-40 border-b border-[#ebebeb] bg-white/95 backdrop-blur-sm">
        <nav
          aria-label="Main"
          className={`${container} flex h-[84px] items-center justify-between gap-6`}
        >
          <a
            href="#top"
            className="dr-display whitespace-nowrap text-[14px] uppercase tracking-[2px] text-[#1f2533] no-underline sm:text-[17px] sm:tracking-[0.32em]"
          >
            Daniel Riemann
          </a>
          <div className="flex items-center gap-5 sm:gap-10">
            <a
              href="#top"
              aria-current="page"
              className="border-b border-[#1f2533] py-3.5 text-[13px] uppercase tracking-[1.5px] text-[#1f2533] no-underline sm:tracking-[0.22em]"
            >
              Home
            </a>
            <a
              href="/about"
              className="border-b border-transparent py-3.5 text-[13px] uppercase tracking-[1.5px] text-[#4a5163] no-underline transition-colors hover:border-[#1f2533] hover:text-[#1f2533] sm:tracking-[0.22em]"
            >
              About
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Above the fold */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden border-b border-[#ebebeb]"
        >
          {/* Diamond photograph behind the hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div
              className="absolute bg-cover bg-bottom"
              style={{
                backgroundImage: `url(${IMG.heroBackdrop})`,
                // Mirrored horizontally so the diamond row sits on the left of the hero.
                transform: "scaleX(-1)",
                // Overhangs to the right, which pushes the diamond row further right
                // while keeping every edge covered (no seam). Bottom-aligned so the
                // whole row of stones sits in frame rather than being cropped.
                top: 0,
                bottom: 0,
                left: 0,
                right: "-12%",
              }}
            />
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(26,22,20,0.2)" }} />
            {/* Same left-to-right light sweep as the framed images below. */}
            <Shimmer width="13%" alpha={0.2} />
          </div>
          <div className={`${container} flex flex-wrap items-end gap-8`}>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8 pt-[5px] md:pt-[clamp(16px,2vw,32px)] md:pb-[clamp(24px,3vw,48px)] pb-[72px]">
              <div className="h-px w-14" style={{ background: "var(--charcoal-eyebrow)" }} />
              <h1
                id="hero-title"
                className="dr-display m-0 text-[clamp(48px,6.4vw,92px)] font-light leading-[1.02] tracking-[-0.01em] text-ivory"
              >
                Daniel Riemann
              </h1>
              <p className="dr-display m-0 text-[clamp(22px,2.2vw,30px)] leading-tight text-ivory/85">
                <Accent color="var(--charcoal-eyebrow)">Pink</Accent> Diamond Specialist
              </p>
              <p className="m-0 max-w-[470px] text-[19px] leading-[1.65] text-charcoal-body text-card">
                Specialising in Pink, Blue, and Red Diamonds from the Argyle Mine in Kununurra,
                Western Australia.
              </p>
              <div className="pt-0 pb-[140px]">
                <a href="#about" className={`${buttonBase} bg-ivory text-ink hover:bg-sand`}>
                  About Daniel
                  <Chevron />
                </a>
              </div>
            </div>
            <div className="relative ml-auto flex min-w-0 max-w-[700px] flex-[0_1_700px] items-end lg:-mr-16 2xl:-mr-32">
              <div className="relative w-full max-w-[700px] md:ml-auto">
                {/* Frame matches the cut-out's own 700 × 652 proportions so the
                    portrait renders at its full uploaded size, uncropped. */}
                <div className="relative aspect-[700/652] overflow-hidden md:translate-x-[30px]">
                  <img
                    src={IMG.heroCutout}
                    alt="Daniel Riemann in a navy jacket and white shirt"
                    className="absolute bottom-0 left-0 block w-full max-w-none"
                    style={{ height: "auto" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2nd fold: ADP */}
        <section aria-labelledby="adp-title" className="py-[clamp(48px,6vw,88px)]">
          <div className={`${container} flex flex-col gap-[clamp(36px,4.5vw,64px)]`}>
            <div className="flex flex-col items-center gap-7 text-center">
              <Eyebrow>The Brokerage</Eyebrow>
              <h2
                id="adp-title"
                className="dr-display m-0 max-w-[860px] text-[clamp(32px,3.8vw,50px)] font-light leading-[1.18] text-[#1f2533]"
              >
                Working For and On Behalf of Australian Diamond Portfolio
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]">
              <div className="min-w-0 flex-[1_1_420px]">
                <FramedImage
                  src={IMG.gemsRow}
                  alt="Four Argyle pink diamonds in pear, round and cushion cuts on an Australian Diamond Portfolio card"
                  delay={-2.5}
                  frameVariant="glow"
                />
              </div>
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6 text-[17px] leading-[1.8] text-[#4a5163]">
                <p className="m-0 text-[21px] leading-[1.6] text-[#1f2533]">
                  Daniel Riemann works for and on behalf of Australian Diamond Portfolio,
                  Australia's specialist diamond brokerage enabling investors and collectors to
                  capitalise on the potential gains of this unique asset class.
                </p>
                <p className="m-0">
                  Established in 2013, Australian Diamond Portfolio has focused on Rare Coloured
                  Diamonds, particularly Pink Diamonds from the Argyle Mine in Kununurra, Western
                  Australia.
                </p>
                <p className="m-0">
                  Australian Diamond Portfolio, alongside its trusted partners, assists investors
                  with market education, sourcing, acquisition, verification and valuations, and
                  storage.
                </p>
                <ul className="m-0 mt-4 list-none border-t border-[#ebebeb] p-0">
                  <ServiceRow n="01">Market Education</ServiceRow>
                  <ServiceRow n="02">Sourcing and Acquisition</ServiceRow>
                  <ServiceRow n="03">Verification and Valuations</ServiceRow>
                  <ServiceRow n="04">Storage</ServiceRow>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Argyle is finite */}
        <section
          aria-label="Argyle pink diamonds are finite"
          className="relative isolate overflow-hidden border-t border-[#ebebeb] bg-[#fbf6f8]"
        >
          <ParallaxBackdrop src={IMG.argyleBackdrop} opacity={0.1} />
          <div
            className={`${container} relative flex flex-col items-center gap-12 py-[clamp(72px,9vw,120px)] text-center`}
          >
            <div className="h-16 w-px bg-[#c8c9cc]" />
            <p
              className="dr-display m-0 max-w-[900px] text-[clamp(26px,2.8vw,38px)] font-light leading-[1.4]"
              style={{ color: NAVY }}
            >
              With the cessation of mining and closure of the Argyle Mine in November 2020, the Pink
              Diamonds from Argyle are now <Accent>finite</Accent>.
            </p>
            <a
              href="https://www.diamondportfolio.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-[#2d3b60] text-[#2d3b60] hover:bg-[#2d3b60] hover:text-white`}
            >
              <span>Visit Australian Diamond Portfolio</span>
              <ExternalArrow />
            </a>
          </div>
        </section>

        {/* At a glance */}
        <section aria-label="At a glance" className="border-b border-[#ebebeb]">
          <div className={`${container} grid grid-cols-1 sm:grid-cols-3`}>
            <Stat value="400+" label="Investors served" />
            <Stat value="2013" label="ADP established" divider />
            <Stat value="2020" label="Argyle Mine closed" divider />
          </div>
        </section>

        {/* 3rd fold: Commitment */}
        <section
          id="about"
          aria-labelledby="commitment-title"
          className="scroll-mt-[84px] pt-[clamp(96px,12vw,180px)] pb-[clamp(72px,8vw,120px)]"
        >
          <div className={`${container} flex flex-col gap-[clamp(64px,8vw,112px)]`}>
            <div className="flex flex-col items-center gap-7 text-center">
              <Eyebrow>Commitment</Eyebrow>
              <h2
                id="commitment-title"
                className="dr-display m-0 max-w-[860px] text-[clamp(32px,3.8vw,50px)] font-light leading-[1.18] text-[#1f2533]"
              >
                Daniel Riemann's <Accent>Commitment</Accent> to His Clients
              </h2>
            </div>

            <div className="flex flex-wrap items-start gap-[clamp(48px,7vw,104px)]">
              <div className="min-w-0 flex-[1_1_400px]">
                <FramedImage
                  src={IMG.danielFull}
                  alt="Daniel Riemann standing beside a blue parrot artwork"
                  delay={-5}
                  shimmerDelay={1.6}
                  frameVariant="glow"
                  objectPosition="50% 40%"
                />
              </div>
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7 text-[17px] leading-[1.8] text-[#4a5163]">
                <p className="m-0 text-[21px] leading-[1.6] text-[#1f2533]">
                  Daniel works with Private Individuals, Mum and Dad Investors, SMSF Trustees,
                  Corporate Entity Directors, and High Net Worth Clients.
                </p>
                <ul
                  className="m-0 flex list-none flex-wrap gap-2.5 p-0"
                  aria-label="Clients Daniel works with"
                >
                  {clientTypes.map((c) => (
                    <li
                      key={c}
                      className="border border-[#e4e6ea] px-[18px] py-2.5 text-[13px] tracking-[0.06em]"
                      style={{ color: NAVY }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="m-0">
                  Over the better part of a decade and working with over 400 investors, he has
                  dedicated himself to becoming a person of value to his clients by providing
                  transparent, relevant, and up-to-date information.
                </p>
                <p className="m-0">
                  He holds the De Beers Diamond Foundation Course Certificate and has spent
                  countless hours reviewing individual diamonds, working alongside Gemologists and
                  Executive Director of Australian Diamond Portfolio, Anna Cisecki, to recommend
                  extraordinary certified Australian Pink Diamonds.
                </p>
                <div className="flex items-center gap-[18px] border-y border-[#ebebeb] py-[22px]">
                  <svg
                    aria-hidden="true"
                    width="30"
                    height="30"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke={ACCENT}
                    strokeWidth="1.2"
                  >
                    <path d="M6 12l5-6h10l5 6-10 14z" />
                    <path d="M6 12h20M11 6l5 20M21 6l-5 20M11 6l-1 6M21 6l1 6" />
                  </svg>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-normal uppercase tracking-[0.24em] text-[#4a5163]">
                      Accreditation
                    </span>
                    <span className="dr-display text-[19px] text-[#1f2533]">
                      De Beers Diamond Foundation Course Certificate
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4th fold: Portfolio */}
        <section
          aria-label="Building a portfolio"
          className="pt-[clamp(48px,6vw,80px)] pb-[clamp(96px,12vw,180px)]"
        >
          <div className={`${container} flex flex-col gap-[clamp(80px,10vw,140px)]`}>
            <div className="flex flex-wrap-reverse items-center gap-[clamp(48px,7vw,104px)]">
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7 text-[17px] leading-[1.8] text-[#4a5163]">
                <Eyebrow>Every Portfolio, Considered</Eyebrow>
                <p className="m-0 text-[21px] leading-[1.6] text-[#1f2533]">
                  Daniel has served investors who acquired larger multi-million dollar portfolios,
                  through to those looking to acquire one or two beautiful investment-quality
                  diamonds, either as part of their own investment portfolio or as something
                  inherently special to pass on to future generations.
                </p>
                <p className="m-0">
                  Whilst recognising that the Pink Diamonds from the Argyle Mine are among Mother
                  Nature's most beautiful creations, Daniel understands the importance of working
                  with each client to build a portfolio suited to their unique circumstances.
                </p>
              </div>
              <div className="min-w-0 flex-[1_1_400px]">
                <FramedImage
                  src={IMG.danielOutdoor}
                  alt="Daniel Riemann in a light blue blazer on a garden terrace"
                  delay={-2}
                  shimmer={false}
                  frameVariant="glow"
                  objectPosition="50% 30%"
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-14 text-center">
              <div className="relative w-full">
                <TraceFrame style={outsideFrame} delay={-1.2} />
                <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#0d0d10]">
                  <img
                    src={IMG.redRadiant}
                    alt="A vivid red Argyle radiant-cut diamond resting on dark sand"
                    loading="lazy"
                    className="dr-drift block h-full w-full object-cover"
                  />
                  <Shimmer width="22%" alpha={0.16} />
                  <Sparkle left="44%" top="26%" size={22} delay={0} />
                  <Sparkle left="57.5%" top="33%" size={16} delay={1.2} />
                  <Sparkle left="47%" top="64%" size={14} delay={2.3} />
                  <Sparkle left="54%" top="20%" size={12} delay={3} />
                </div>
              </div>
              <div className="h-px w-14" style={{ background: ACCENT }} />
              <p
                className="dr-display m-0 max-w-[940px] text-[clamp(24px,2.6vw,34px)] font-light leading-[1.45]"
                style={{ color: NAVY }}
              >
                By carefully selecting exceptional quality Pink Diamonds with internationally
                recognised certification, his objective is to help his clients build a robust and
                meaningful diamond portfolio with the potential to appreciate in value over time.
              </p>
              <a
                href="#about"
                className={`${buttonBase} bg-[#2d3b60] text-white hover:bg-[#1f2533]`}
              >
                About Daniel
                <Chevron />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-[#e4e6ea]" style={{ background: NAVY }}>
        <div className={`${container} flex flex-col gap-8 py-16`}>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-col gap-2">
              <span className="dr-display text-[17px] uppercase tracking-[0.32em] text-white">
                Daniel Riemann
              </span>
              <span className="text-[14px] text-[#c8c9cc]">
                Pink Diamond Specialist, working on behalf of Australian Diamond Portfolio
              </span>
            </div>
            <nav aria-label="Footer" className="flex gap-10">
              <a
                href="#top"
                className="py-3 text-[13px] uppercase tracking-[0.22em] text-white no-underline"
              >
                Home
              </a>
              <a
                href="#about"
                className="py-3 text-[13px] uppercase tracking-[0.22em] text-white no-underline"
              >
                About
              </a>
            </nav>
          </div>
          <p className="m-0 border-t border-white/15 pt-6 text-[13px] leading-relaxed text-[#c8c9cc]">
            General information only, not financial, investment or legal advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

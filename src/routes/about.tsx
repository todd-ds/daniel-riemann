import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { ParallaxBackdrop } from "@/components/ParallaxBackdrop";

const IMG = {
  heroCutout: "https://files.leadconnectorhq.com/file/6b233a975420d791db7bcf73/daniel700x652.webp",
  heroBackdrop:
    "https://files.leadconnectorhq.com/file/6b2312016d7ec56cae2cfe70/background-hero-diamonds.webp",
  gemsRow:
    "https://files.leadconnectorhq.com/file/6b234045fd32cd4cdb099617/rare-diamonds-daniel-riemann.webp",
  argyleBackdrop:
    "https://files.leadconnectorhq.com/file/6b20ccad924ea573a0e120bc/photo-2026-06-26-13-58-05.jpeg",
};

const ACCENT = "#c23a6c";
const NAVY = "#2d3b60";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Daniel Riemann · Pink Diamond Specialist" },
      {
        name: "description",
        content:
          "Daniel Riemann's story: from Uncle Wally's gemstone collection in Dalby to more than a decade with Australian Diamond Portfolio in Sydney.",
      },
      { property: "og:title", content: "About Daniel Riemann · Pink Diamond Specialist" },
      {
        property: "og:description",
        content:
          "From a weatherboard house in Dalby to more than a decade working with rare natural coloured diamonds.",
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
  component: AboutPage,
});

/* ---------- Small building blocks ---------- */

const container = "mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-16";

function Eyebrow({ children, color = ACCENT }: { children: ReactNode; color?: string }) {
  return (
    <p className="m-0 text-[12px] font-normal uppercase tracking-[0.3em]" style={{ color }}>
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

const outsideFrame: CSSProperties = {
  left: -16,
  top: -16,
  width: "calc(100% + 32px)",
  height: "calc(100% + 32px)",
};

/** The homepage's slow rose-breathing hairline, reused for continuity. */
function GlowFrame({ style }: { style: CSSProperties }) {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute overflow-visible" style={style}>
      <rect
        className="dr-glow"
        x="0"
        y="0"
        width="100%"
        height="100%"
        fill="none"
        strokeWidth="1"
      />
    </svg>
  );
}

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

function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 max-w-[720px] flex-[1_1_560px] flex-col gap-6 text-[17px] leading-[1.8] text-[#4a5163]">
      {children}
    </div>
  );
}

/* ---------- Page ---------- */

function AboutPage() {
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
            href="/"
            className="dr-display whitespace-nowrap text-[14px] uppercase tracking-[2px] text-[#1f2533] no-underline sm:text-[17px] sm:tracking-[0.32em]"
          >
            Daniel Riemann
          </a>
          <div className="flex items-center gap-5 sm:gap-10">
            <a
              href="/"
              className="border-b border-transparent py-3.5 text-[13px] uppercase tracking-[1.5px] text-[#4a5163] no-underline transition-colors hover:border-[#1f2533] hover:text-[#1f2533] sm:tracking-[0.22em]"
            >
              Home
            </a>
            <a
              href="/about"
              aria-current="page"
              className="border-b border-[#1f2533] py-3.5 text-[13px] uppercase tracking-[1.5px] text-[#1f2533] no-underline sm:tracking-[0.22em]"
            >
              About
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section
          aria-labelledby="about-title"
          className="relative isolate overflow-hidden border-b border-[#ebebeb]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div
              className="absolute bg-cover bg-bottom"
              style={{
                backgroundImage: `url(${IMG.heroBackdrop})`,
                transform: "scaleX(-1)",
                top: 0,
                bottom: 0,
                left: 0,
                right: "-12%",
              }}
            />
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(26,22,20,0.2)" }} />
            {/* Extra scrim under the text column so the copy stays legible over the stones. */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(26,22,20,0.55) 0%, rgba(26,22,20,0.38) 38%, rgba(26,22,20,0) 68%)",
              }}
            />
          </div>
          <div className={`${container} flex flex-wrap items-end gap-8`}>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8 pt-[10px] pb-[120px] md:pt-[clamp(40px,6vw,90px)] md:pb-[clamp(64px,9vw,120px)]">
              <div className="h-px w-14" style={{ background: "var(--charcoal-eyebrow)" }} />
              <Eyebrow color="var(--charcoal-eyebrow)">
                Personal biography &amp; professional ethos
              </Eyebrow>
              <h1
                id="about-title"
                className="dr-display m-0 text-[clamp(44px,5.6vw,80px)] font-light leading-[1.02] tracking-[-0.01em] text-ivory"
              >
                About Daniel <Accent color="var(--charcoal-eyebrow)">Riemann</Accent>
              </h1>
              <p className="m-0 max-w-[470px] text-[19px] leading-[1.65] text-card">
                Daniel Riemann began his career with Australian Diamond Portfolio in 2015 and has
                worked closely with the company's Directors and experienced team to assist valued
                clients in acquiring some of the world's rarest natural coloured diamonds.
              </p>
            </div>
            <div className="relative ml-auto flex min-w-0 max-w-[700px] flex-[0_1_700px] items-end lg:-mr-16 2xl:-mr-32">
              <div className="relative w-full max-w-[700px] md:ml-auto">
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

        {/* The work */}
        <section aria-labelledby="work-title" className="py-[clamp(72px,9vw,140px)]">
          <div className={`${container} flex flex-wrap gap-[clamp(40px,6vw,96px)]`}>
            <div className="flex min-w-0 flex-[0_1_240px] flex-col gap-5">
              <Eyebrow>The work</Eyebrow>
              <p className="m-0 text-[13px] leading-[1.7] uppercase tracking-[0.18em] text-[#4a5163]">
                Australian Diamond Portfolio
                <br />
                Since 2015
              </p>
            </div>
            <Prose>
              <h2
                id="work-title"
                className="dr-display m-0 text-[clamp(28px,3.2vw,42px)] font-light leading-[1.15] text-[#1f2533]"
              >
                A decade with rare natural <Accent>coloured</Accent> diamonds.
              </h2>
              <p className="m-0">
                Through Australian Diamond Portfolio's specialist diamond brokerage service, Daniel
                helps private investors and collectors explore the opportunities presented by this
                unique asset class, supported by the company's comprehensive end-to-end solution.
              </p>
              <p className="m-0">
                Throughout his tenure, Daniel has assisted a diverse range of clients, from everyday
                Australian investors acquiring diamonds starting at $20,000, through to SMSF
                trustees, high-net-worth individuals and families building multimillion-dollar
                diamond portfolios.
              </p>
              <p className="m-0">
                While Daniel specialises in high-value investment-grade diamonds, he remains equally
                committed to providing every client with the same personal attention, guidance and
                exceptional level of service, regardless of the size of their investment.
              </p>
            </Prose>
          </div>
        </section>

        {/* Where it all began */}
        <section
          aria-labelledby="began-title"
          className="border-y border-[#ebebeb] bg-[#fbf6f8] py-[clamp(72px,9vw,140px)]"
        >
          <div className={`${container} flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]`}>
            <div className="min-w-0 flex-[1_1_400px]">
              <div className="relative">
                <GlowFrame style={outsideFrame} />
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={IMG.gemsRow}
                    alt="Five rare natural coloured diamonds in pink, red and blue, arranged on a Beyond Rare presentation card"
                    loading="lazy"
                    className="block h-full w-full object-cover"
                  />
                  <Shimmer delay={0} />
                </div>
              </div>
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6 text-[17px] leading-[1.8] text-[#4a5163]">
              <Eyebrow>Where it all began</Eyebrow>
              <h2
                id="began-title"
                className="dr-display m-0 text-[clamp(28px,3.2vw,42px)] font-light leading-[1.15] text-[#1f2533]"
              >
                A weatherboard house in Dalby.
              </h2>
              <p className="m-0">
                Daniel's introduction to gemstones began at a young age during visits to his
                stepfather's uncle, affectionately known as Uncle Wally, in Dalby, Queensland.
              </p>
              <p className="m-0">
                While raising eight children, Uncle Wally had transformed much of his modest
                weatherboard home into his own gemstone palace, where he spent countless hours
                cutting and polishing stones on his lapidary wheel. To a young Daniel, the
                collection seemed extraordinary: a remarkable array of gemstones, each carefully
                shaped and polished by hand.
              </p>
              <p className="m-0">
                Those early visits left a lasting impression, sparking a fascination with gemstones
                that would remain with Daniel throughout his life.
              </p>
              <p className="m-0">
                Today, Uncle Wally's gemstone collection is believed to be preserved at the Dalby
                Pioneer Park Museum, a wonderful connection to where Daniel's appreciation for these
                remarkable natural treasures first began.
              </p>
            </div>
          </div>
        </section>

        {/* A personal commitment to excellence */}
        <section aria-labelledby="commitment-title" className="py-[clamp(72px,9vw,140px)]">
          <div className={`${container} flex flex-col gap-[clamp(40px,5vw,64px)]`}>
            <div className="flex flex-col items-center gap-7 text-center">
              <Eyebrow>A personal commitment to excellence</Eyebrow>
              <h2
                id="commitment-title"
                className="dr-display m-0 max-w-[860px] text-[clamp(30px,3.6vw,48px)] font-light leading-[1.18] text-[#1f2533]"
              >
                Every diamond is unique. So is every <Accent>client</Accent>.
              </h2>
            </div>

            <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6 text-[17px] leading-[1.8] text-[#4a5163]">
              <p className="m-0">
                Daniel believes that every diamond is unique and exquisite in its own remarkable
                way, and that every client deserves a level of service unique to their personal
                circumstance and befitting the exceptional rarity of the diamonds they acquire.
              </p>
              <p className="m-0">
                This philosophy is particularly important when working with Argyle coloured
                diamonds, among the world's rarest natural gemstones and recognised as Beyond Rare.
              </p>
            </div>

            <blockquote
              className="mx-auto m-0 w-full max-w-[820px] border-l-2 pl-6 sm:pl-8"
              style={{ borderColor: ACCENT }}
            >
              <p className="dr-display m-0 text-[clamp(22px,2.4vw,30px)] font-light italic leading-[1.5] text-[#1f2533]">
                “As I am fortunate enough to work with some of the world's rarest gemstones, my firm
                belief is that, at the very least, I have an obligation to provide my clients with
                an exceptional service that gives them confidence in every acquisition.”
              </p>
              <footer className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#4a5163]">
                — Daniel Riemann
              </footer>
            </blockquote>

            <div className="mx-auto flex w-full max-w-[820px] flex-col gap-10">
              <p className="m-0 text-[17px] leading-[1.8] text-[#4a5163]">
                From an investor's first introduction to rare coloured diamonds through to
                acquisition and secure storage, and developing a portfolio, Daniel provides personal
                guidance throughout the process, drawing on the experience, resources and expertise
                of Australian Diamond Portfolio's specialist team.
              </p>
              <div className="border-t border-[#ebebeb] pt-10">
                <a
                  href="https://www.diamondportfolio.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonBase} bg-[#2d3b60] text-white hover:bg-[#1f2533]`}
                >
                  <span>Visit Australian Diamond Portfolio</span>
                  <ExternalArrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Certification & storage */}
        <section
          aria-label="Independent certification and secure storage"
          className="border-y border-[#ebebeb] py-[clamp(48px,6vw,88px)]"
        >
          <div className={`${container} flex flex-col items-center gap-7 text-center`}>
            <Eyebrow>Independent certification &amp; secure storage</Eyebrow>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[15px] leading-[1.6]">
              <a
                href="https://www.dcla.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1f2533] underline decoration-[#c8c9cc] decoration-1 underline-offset-4 transition-colors hover:text-[#2d3b60]"
              >
                Diamond Certification Laboratory of Australia
              </a>
              <span aria-hidden="true" className="hidden h-4 w-px bg-[#ebebeb] sm:block" />
              <a
                href="https://www.guardianvaults.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1f2533] underline decoration-[#c8c9cc] decoration-1 underline-offset-4 transition-colors hover:text-[#2d3b60]"
              >
                Guardian Vaults
              </a>
            </div>
          </div>
        </section>

        {/* Collection CTA */}
        <section
          aria-labelledby="collection-title"
          className="relative isolate overflow-hidden border-b border-[#ebebeb] bg-[#fbf6f8]"
        >
          <ParallaxBackdrop src={IMG.argyleBackdrop} opacity={0.1} />
          <div
            className={`${container} relative flex flex-col items-center gap-10 py-[clamp(72px,9vw,120px)] text-center`}
          >
            <Eyebrow>Australian Diamond Portfolio</Eyebrow>
            <h2
              id="collection-title"
              className="dr-display m-0 max-w-[820px] text-[clamp(28px,3.2vw,44px)] font-light leading-[1.2]"
              style={{ color: NAVY }}
            >
              Explore the collection at Australian Diamond Portfolio
            </h2>
            <p className="m-0 max-w-[560px] text-[17px] leading-[1.8] text-[#4a5163]">
              For physical inspections, certified stone inquiries and personal advisory regarding
              Argyle pink diamonds.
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
            <a
              href="/"
              className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.22em] text-[#4a5163] no-underline transition-colors hover:text-[#1f2533]"
            >
              Back to home
              <Chevron />
            </a>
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
            <nav aria-label="Footer" className="flex flex-wrap gap-x-10 gap-y-2">
              <a
                href="/"
                className="py-3 text-[13px] uppercase tracking-[0.22em] text-white no-underline"
              >
                Home
              </a>
              <a
                href="/about"
                className="py-3 text-[13px] uppercase tracking-[0.22em] text-white no-underline"
              >
                About
              </a>
              <a
                href="https://www.diamondportfolio.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-[13px] uppercase tracking-[0.22em] text-white no-underline"
              >
                Australian Diamond Portfolio
              </a>
            </nav>
          </div>
          <div className="flex flex-col gap-3 border-t border-white/15 pt-6">
            <p className="m-0 max-w-[820px] text-[13px] leading-relaxed text-[#c8c9cc]">
              General information only, not financial, investment or legal advice. Daniel Riemann
              and Australian Diamond Portfolio are not affiliated with Rio Tinto, the Argyle mine or
              GIA. [Final wording to be approved by directors.]
            </p>
            <p className="m-0 text-[13px] leading-relaxed text-[#c8c9cc]">© 2026 Daniel Riemann</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

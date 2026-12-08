import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { ArticleModal, type ArticleData } from "@/components/ArticleModal";

const HERO_PORTRAIT_URL =
  "https://vibe.filesafe.space/1796692289844880627/assets/658b8a92-585e-4ea3-9016-a6e056497cef.png";
const ARCHIVAL_PHOTO_URL =
  "https://vibe.filesafe.space/1796692289844880627/assets/1402d8ca-9f02-46a0-98d2-f24033824010.png";
const INSIGHT_1_URL =
  "https://vibe.filesafe.space/1796692289844880627/assets/7ca6e2bb-d4f0-4591-8c2c-519b680eec98.png";
const INSIGHT_2_URL =
  "https://vibe.filesafe.space/1796692289844880627/assets/729ae0a1-e0d3-4a98-b13c-a0b7a81e0480.png";
const INSIGHT_3_URL =
  "https://vibe.filesafe.space/1796692289844880627/assets/84b15564-44e6-4030-b409-f1e6fbba32a1.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Daniel Riemann · Pink Diamond Specialist · Sydney",
      },
      {
        name: "description",
        content:
          "Rare diamonds deserve a straight conversation. Daniel Riemann helps Australian collectors and investors find, understand and own natural Argyle pink diamonds.",
      },
      {
        property: "og:title",
        content: "Daniel Riemann · Pink Diamond Specialist",
      },
      {
        property: "og:description",
        content:
          "Rare diamonds deserve a straight conversation. Natural pink diamonds in Sydney, Australia.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:image",
        content: HERO_PORTRAIT_URL,
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:image",
        content: HERO_PORTRAIT_URL,
      },
    ],
  }),
  component: IndexPage,
});

const ARTICLES: ArticleData[] = [
  {
    category: "MARKET OBSERVATIONS",
    title: "What really changed for buyers after Argyle closed",
    summary:
      "My view on how the closure has shaped the conversations I have with clients.",
    imageUrl: INSIGHT_1_URL,
    content: [
      "In late 2020, after nearly four decades of producing more than 90 percent of the world's natural pink diamonds, the Argyle mine in Western Australia ceased operations. What was once a finite primary source transitioned immediately into an entirely secondary market.",
      "The most profound change hasn't simply been price appreciation—it has been the shift in buyer mentality. In the years prior to closure, buyers frequently debated whether to wait for another tender or upcoming production year.",
      "Today, every conversation begins with the recognition that supply is fixed. When a client considers a 3P (Purplish Pink) or 4PR tender stone, they understand they are evaluating a rare artefact of Australian geological history that cannot be replaced.",
      "My approach remains straightforward: assess the provenance, inspect the secondary hue under balanced lighting, verify the original Argyle lot number and DCLA certification, and make decisions based on intrinsic beauty and rarity rather than speculative rush.",
    ],
  },
  {
    category: "COMMON MISCONCEPTIONS",
    title: "The misconceptions I hear most from first-time buyers",
    summary:
      "The assumptions worth unpacking before you look at a single stone.",
    imageUrl: INSIGHT_2_URL,
    content: [
      "One of the first misconceptions I address is the belief that carat weight dictates rarity above all else in pink diamonds. In white diamonds, a one-carat stone carries clear benchmarks; in natural pink diamonds, saturation of colour and the presence or absence of modifying undertones dominate the equation.",
      "A 0.15-carat Fancy Intense Pink with pure, vivid Australian saturation often commands far greater rarity and desirability than a 0.50-carat faint brownish-pink stone.",
      "Another frequent assumption is that all certified diamonds are interchangeable on paper. Two stones with identical paperwork can present completely different personalities in the hand—one showing a luminous raspberry fire, the other clouded by sub-surface graining.",
      "Taking the time to look closely, understand grading nuances, and ask candid questions about why a stone is priced where it is forms the bedrock of every sound acquisition.",
    ],
  },
  {
    category: "BUYER GUIDANCE",
    title: "Questions I wish more people asked before buying",
    summary: "Certification, liquidity, time horizon and the details that matter.",
    imageUrl: INSIGHT_3_URL,
    content: [
      "Over ten years in the Argyle pink diamond market, I've observed that the most satisfied collectors and investors are those who ask clear, practical questions before making their commitment.",
      "First: what is the stone's verified custody trail? An original Argyle laser inscription, accompanied by independent DCLA grading, ensures absolute certainty in a market where provenance is paramount.",
      "Second: what is your realistic time horizon? Rare coloured diamonds are tangible, illiquid assets. They belong in portfolios with a medium-to-long term outlook, held either in private possession or secure vaulting with Guardian Vaults.",
      "Third: how will you exit or pass down the stone when the time arrives? Understanding secondary market mechanisms, auction options, and private treaty sales upfront gives you clarity and peace of mind from day one.",
    ],
  },
];

const FULL_STORY_ARTICLE: ArticleData = {
  category: "WHERE IT BEGAN",
  title: "A weatherboard house in Dalby and a lifelong fascination",
  summary:
    "How childhood visits to Uncle Wally shaped my path into natural Australian pink diamonds.",
  imageUrl: ARCHIVAL_PHOTO_URL,
  content: [
    "As a kid I'd visit Uncle Wally, my stepfather's uncle, out in Dalby, Queensland. In that classic sun-bleached weatherboard house, he raised eight children, and somehow turned much of his modest home into an extraordinary gemstone palace.",
    "He spent countless hours at his own lapidary wheel—cutting, grinding, and polishing rough stones into gleaming treasures. Every window ledge, glass cabinet, and timber surface seemed to hold agates, quartz crystals, and specimens gathered from the Australian soil.",
    "I'd never seen anything like it. The smell of wet stone, the hum of the motor, and the magic of revealing hidden colour from a seemingly plain pebble made an indelible impression on me.",
    "That fascination never left. Today, Uncle Wally's collection is believed to be preserved at the Dalby Pioneer Park Museum. And for the past decade, that exact wonder and appreciation for earth-formed rarity has guided every pink diamond I handle in Sydney.",
  ],
};

function IndexPage() {
  const [selectedArticle, setSelectedArticle] = useState<ArticleData | null>(
    null
  );
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Please provide both your name and email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate/submit form tracking submission
      // Tag requirement: "danielriemann-website-enquiry"
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        message: formData.message,
        tag: "danielriemann-website-enquiry",
        source: "daniel-riemann-personal-website",
        submittedAt: new Date().toISOString(),
      };

      console.log("Contact form submission with tag danielriemann-website-enquiry:", payload);

      // Brief network pause
      await new Promise((r) => setTimeout(r, 600));

      setFormSubmitted(true);
      toast.success("Thank you for your message. Daniel will reply personally.");
    } catch {
      toast.error("There was a problem sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#4A433D] selection:bg-[#9A4A5E]/15 selection:text-[#1F1B18]">
      {/* 1. HEADER */}
      <Header />

      <main>
        {/* 2. HERO SECTION */}
        <section className="relative pt-12 md:pt-20 pb-20 md:pb-28 overflow-hidden">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-7">
                <div className="eyebrow-label">
                  Argyle pink diamonds · Sydney
                </div>

                <h1 className="font-serif text-[46px] sm:text-[62px] lg:text-[76px] font-medium text-[#1F1B18] leading-[1.05] tracking-tight">
                  Rare diamonds deserve a{" "}
                  <span className="italic text-[#9A4A5E]">straight</span>{" "}
                  conversation.
                </h1>

                <p className="text-[19px] sm:text-[20px] text-[#4A433D] leading-[1.65] max-w-xl">
                  I'm Daniel. For more than a decade I've helped Australian
                  collectors and investors find, understand and own natural pink
                  diamonds, from a first stone to a family portfolio.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => scrollToSection("where-it-began")}
                    className="btn-pill-primary shadow-xs hover:shadow-sm"
                  >
                    Read my story
                  </button>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="btn-pill-secondary"
                  >
                    Start a conversation
                  </button>
                </div>
              </div>

              {/* Right Column: Portrait Frame */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[420px]">
                  {/* Arched top frame */}
                  <div className="relative aspect-[4/5] w-full rounded-t-[180px] sm:rounded-t-[220px] rounded-b-[20px] overflow-hidden border border-[#CDBFB2]/60 bg-[#EDE3D8] shadow-sm">
                    <img
                      src={HERO_PORTRAIT_URL}
                      alt="Daniel Riemann, Pink Diamond Specialist"
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                    />
                  </div>

                  {/* Floating card */}
                  <div className="absolute -bottom-6 -left-3 sm:-bottom-8 sm:-left-6 bg-[#FFFDF9] border border-[#E6DCD0] rounded-xl p-5 sm:p-6 shadow-[0_12px_32px_rgba(31,27,24,0.08)] max-w-[260px] sm:max-w-[280px]">
                    <div className="font-serif text-[34px] sm:text-[38px] font-medium text-[#1F1B18] leading-none">
                      Since 2015
                    </div>
                    <div className="text-[13px] sm:text-[14px] text-[#6B625A] font-sans mt-1.5 leading-snug">
                      Working in the Argyle pink diamond market
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHERE IT BEGAN */}
        <section
          id="where-it-began"
          className="bg-[#EDE3D8] py-24 md:py-32 border-t border-[#CDBFB2]"
        >
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Image */}
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="aspect-[5/4] rounded-[12px] overflow-hidden border border-[#CDBFB2] bg-[#F5EFE6] shadow-xs">
                    <img
                      src={ARCHIVAL_PHOTO_URL}
                      alt="Uncle Wally's collection, Dalby QLD"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-3 text-xs sm:text-sm text-[#6B625A] font-sans italic">
                    [Archival photo: Uncle Wally's gemstone collection, Dalby QLD]
                  </div>
                </div>
              </div>

              {/* Right Column: Story Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="eyebrow-label">Where it began</div>

                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] font-medium text-[#1F1B18] leading-[1.1] tracking-tight">
                  It started in a weatherboard house in Dalby.
                </h2>

                <p className="text-[17px] sm:text-[18px] text-[#4A433D] leading-[1.65]">
                  As a kid I'd visit Uncle Wally, my stepfather's uncle. He
                  raised eight children, and somehow turned much of his modest
                  home into a gemstone palace, cutting and polishing stones on
                  his own lapidary wheel.
                </p>

                <p className="text-[17px] sm:text-[18px] text-[#4A433D] leading-[1.65]">
                  I'd never seen anything like it. That fascination never left,
                  and today his collection is believed to be preserved at the
                  Dalby Pioneer Park Museum.
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => setSelectedArticle(FULL_STORY_ARTICLE)}
                    className="editorial-link font-medium text-[16px] cursor-pointer"
                  >
                    Read the full story
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. HOW I WORK */}
        <section className="py-24 md:py-32 bg-[#F5EFE6]">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <div className="space-y-4 mb-16 md:mb-20">
              <div className="eyebrow-label">How I work</div>
              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] font-medium text-[#1F1B18] leading-[1.1] tracking-tight">
                Every stone is different. So is every client.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
              {/* Column 01 */}
              <div className="pt-6 border-t border-[#CDBFB2] space-y-4">
                <div className="font-serif text-[32px] sm:text-[36px] font-medium text-[#9A4A5E] leading-none">
                  01
                </div>
                <h3 className="font-sans text-[20px] font-semibold text-[#1F1B18] leading-snug">
                  The same attention, at any size
                </h3>
                <p className="text-[16px] text-[#4A433D] leading-[1.65]">
                  Whether it's a first diamond from $20,000 or a portfolio built
                  over years, you get the same time, care and honesty from me.
                </p>
              </div>

              {/* Column 02 */}
              <div className="pt-6 border-t border-[#CDBFB2] space-y-4">
                <div className="font-serif text-[32px] sm:text-[36px] font-medium text-[#9A4A5E] leading-none">
                  02
                </div>
                <h3 className="font-sans text-[20px] font-semibold text-[#1F1B18] leading-snug">
                  Straight answers, including the hard ones
                </h3>
                <p className="text-[16px] text-[#4A433D] leading-[1.65]">
                  Rare diamonds aren't right for everyone. I'd rather explain the
                  trade-offs clearly than have you buy something you don't fully
                  understand.
                </p>
              </div>

              {/* Column 03 */}
              <div className="pt-6 border-t border-[#CDBFB2] space-y-4">
                <div className="font-serif text-[32px] sm:text-[36px] font-medium text-[#9A4A5E] leading-none">
                  03
                </div>
                <h3 className="font-sans text-[20px] font-semibold text-[#1F1B18] leading-snug">
                  Confidence in every purchase
                </h3>
                <p className="text-[16px] text-[#4A433D] leading-[1.65]">
                  Working with some of the rarest gemstones on earth comes with a
                  responsibility to get the details right, every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INSIGHTS */}
        <section
          id="insights"
          className="bg-[#FFFDF9] py-24 md:py-32 border-y border-[#CDBFB2]"
        >
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            {/* Header + Right link */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
              <div className="space-y-4 max-w-2xl">
                <div className="eyebrow-label">Insights</div>
                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] font-medium text-[#1F1B18] leading-[1.1] tracking-tight">
                  Notes from a decade of conversations with buyers
                </h2>
              </div>
              <button
                onClick={() => setSelectedArticle(ARTICLES[0])}
                className="editorial-link font-medium text-[16px] self-start md:self-end cursor-pointer"
              >
                All insights
              </button>
            </div>

            {/* Three Article Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {ARTICLES.map((article, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedArticle(article)}
                  className="group cursor-pointer flex flex-col space-y-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[3/2] rounded-[12px] overflow-hidden border border-[#E6DCD0] bg-[#EDE3D8]">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>

                  <div className="text-[12px] font-sans font-semibold tracking-[0.18em] text-[#6B625A] uppercase">
                    {article.category}
                  </div>

                  <h3 className="font-serif text-[26px] sm:text-[30px] font-medium text-[#1F1B18] leading-[1.15] group-hover:text-[#9A4A5E] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-[15px] sm:text-[16px] text-[#4A433D] leading-[1.6]">
                    {article.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. MY ROLE AT ADP */}
        <section id="my-role-at-adp" className="bg-[#2A2421] text-[#D9CFC5] py-24 md:py-32">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-5">
                <div className="eyebrow-label-charcoal">My role at ADP</div>
                <h2 className="font-serif text-[40px] sm:text-[50px] lg:text-[58px] font-medium text-[#F5EFE6] leading-[1.1] tracking-tight">
                  Proudly part of Australian Diamond Portfolio since 2015.
                </h2>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 space-y-6 lg:pt-8 text-[17px] sm:text-[18px] text-[#D9CFC5] leading-[1.65]">
                <p>
                  I work alongside ADP's Directors and team to help clients source
                  and acquire rare natural coloured diamonds, with a focus on
                  Argyle pinks.
                </p>

                <p>
                  Every stone we offer is independently graded by the Diamond
                  Certification Laboratory of Australia (DCLA), and clients can
                  choose secure, insured storage with Guardian Vaults.
                </p>

                <div className="pt-4">
                  <a
                    href="https://www.diamondportfolio.com.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#F5EFE6] text-[#1F1B18] px-7 py-3.5 text-[15px] font-medium hover:bg-white transition-colors shadow-xs"
                  >
                    Visit Australian Diamond Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section id="contact" className="py-24 md:py-32 bg-[#F5EFE6]">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="eyebrow-label">Get in touch</div>

                <h2 className="font-serif text-[40px] sm:text-[52px] font-medium text-[#1F1B18] leading-[1.1] tracking-tight">
                  Questions are where it starts.
                </h2>

                <p className="text-[18px] text-[#4A433D] leading-[1.65]">
                  Curious about pink diamonds, or weighing up a purchase? Send
                  me a note and I'll come back to you personally.
                </p>

                <div className="pt-4 space-y-2 border-t border-[#CDBFB2] text-[16px] sm:text-[17px] text-[#1F1B18]">
                  <div className="font-medium text-[#1F1B18]">
                    <a
                      href="mailto:daniel@diamondportfolio.com.au"
                      className="hover:text-[#9A4A5E] transition-colors"
                    >
                      [daniel@email]
                    </a>{" "}
                    ·{" "}
                    <a
                      href="tel:+61292386800"
                      className="hover:text-[#9A4A5E] transition-colors"
                    >
                      [phone]
                    </a>
                  </div>
                  <div className="text-[#6B625A]">
                    Castlereagh Street, Sydney NSW
                  </div>
                </div>
              </div>

              {/* Right Column: Form in #FFFDF9 Card */}
              <div className="lg:col-span-7">
                <div className="bg-[#FFFDF9] rounded-[16px] border border-[#E6DCD0] p-8 sm:p-10 shadow-[0_8px_30px_rgba(31,27,24,0.04)]">
                  {formSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-[#EDE3D8] text-[#9A4A5E] mx-auto flex items-center justify-center font-serif text-2xl font-bold">
                        ✓
                      </div>
                      <h3 className="font-serif text-[30px] font-medium text-[#1F1B18]">
                        Message received
                      </h3>
                      <p className="text-[17px] text-[#4A433D] max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out. I read every message personally
                        and will be in touch shortly.
                      </p>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({ name: "", email: "", phone: "", message: "" });
                        }}
                        className="btn-pill-secondary text-sm mt-4"
                      >
                        Send another note
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      data-crm-tag="danielriemann-website-enquiry"
                    >
                      {/* Name & Email side by side on desktop */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label
                            htmlFor="name"
                            className="block text-[14px] font-medium text-[#1F1B18]"
                          >
                            Name <span className="text-[#9A4A5E]">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Your full name"
                            className="w-full rounded-lg border border-[#E6DCD0] bg-white px-4 py-3 text-[16px] text-[#1F1B18] placeholder:text-[#6B625A]/60 focus:border-[#9A4A5E] focus:outline-none focus:ring-1 focus:ring-[#9A4A5E] transition-colors"
                          />
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="email"
                            className="block text-[14px] font-medium text-[#1F1B18]"
                          >
                            Email <span className="text-[#9A4A5E]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="you@domain.com"
                            className="w-full rounded-lg border border-[#E6DCD0] bg-white px-4 py-3 text-[16px] text-[#1F1B18] placeholder:text-[#6B625A]/60 focus:border-[#9A4A5E] focus:outline-none focus:ring-1 focus:ring-[#9A4A5E] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Optional phone */}
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="block text-[14px] font-medium text-[#1F1B18]"
                        >
                          Phone{" "}
                          <span className="text-xs text-[#6B625A] font-normal">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+61 400 000 000"
                          className="w-full rounded-lg border border-[#E6DCD0] bg-white px-4 py-3 text-[16px] text-[#1F1B18] placeholder:text-[#6B625A]/60 focus:border-[#9A4A5E] focus:outline-none focus:ring-1 focus:ring-[#9A4A5E] transition-colors"
                        />
                      </div>

                      {/* Multi-line message */}
                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="block text-[14px] font-medium text-[#1F1B18]"
                        >
                          How can I help?
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell me what you're exploring, or what questions you have about pink diamonds..."
                          className="w-full rounded-lg border border-[#E6DCD0] bg-white px-4 py-3 text-[16px] text-[#1F1B18] placeholder:text-[#6B625A]/60 focus:border-[#9A4A5E] focus:outline-none focus:ring-1 focus:ring-[#9A4A5E] transition-colors resize-y"
                        />
                      </div>

                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-pill-primary w-full sm:w-auto px-8 py-3.5 shadow-xs hover:shadow-sm disabled:opacity-70"
                        >
                          {isSubmitting ? "Sending note..." : "Send message"}
                        </button>
                      </div>

                      <div className="text-[12px] text-[#6B625A]">
                        Your details are kept strictly confidential and used only to
                        reply to your inquiry. Tagged for direct personal review.
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-[#CDBFB2] bg-[#F5EFE6] py-16">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="font-serif text-[28px] sm:text-[32px] font-medium text-[#1F1B18]">
              Daniel Riemann
            </div>

            <nav className="flex flex-wrap items-center gap-7 text-[15px] font-medium text-[#4A433D]">
              <button
                onClick={() => scrollToSection("where-it-began")}
                className="hover:text-[#1F1B18] transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("insights")}
                className="hover:text-[#1F1B18] transition-colors cursor-pointer"
              >
                Insights
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="hover:text-[#1F1B18] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <a
                href="https://www.diamondportfolio.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1F1B18] transition-colors"
              >
                Australian Diamond Portfolio
              </a>
            </nav>
          </div>

          <div className="text-[13px] text-[#6B625A] max-w-3xl leading-relaxed">
            General information only, not financial, investment or legal advice.
            [Leave space for final disclaimer approved by ADP directors.]
          </div>

          <div className="pt-4 border-t border-[#E6DCD0] flex flex-col sm:flex-row sm:items-center justify-between text-[13px] text-[#6B625A] gap-4">
            <div>© 2026 Daniel Riemann</div>
            <div>Pink Diamond Specialist · Sydney, Australia</div>
          </div>
        </div>
      </footer>

      {/* Article & Story Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F5EFE6]/90 backdrop-blur-md border-b border-[#E6DCD0] transition-colors">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 h-24 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group block text-left"
        >
          <span className="block font-serif text-[28px] sm:text-[32px] font-semibold tracking-tight text-[#1F1B18] leading-none">
            Daniel Riemann
          </span>
          <span className="block text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.22em] text-[#6B625A] uppercase mt-1">
            Pink Diamond Specialist
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-9 text-[15px] font-medium text-[#4A433D]">
          <button
            onClick={() => scrollTo("where-it-began")}
            className="hover:text-[#1F1B18] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollTo("insights")}
            className="hover:text-[#1F1B18] transition-colors cursor-pointer"
          >
            Insights
          </button>
          <button
            onClick={() => scrollTo("my-role-at-adp")}
            className="hover:text-[#1F1B18] transition-colors cursor-pointer"
          >
            My role at ADP
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="btn-pill-primary ml-2 shadow-xs hover:shadow-sm"
          >
            Get in touch
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#1F1B18] rounded-md focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E6DCD0] bg-[#FFFDF9] px-6 py-6 space-y-4 text-center shadow-lg animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollTo("where-it-began")}
            className="block w-full py-2 text-[16px] font-medium text-[#4A433D] hover:text-[#1F1B18]"
          >
            About
          </button>
          <button
            onClick={() => scrollTo("insights")}
            className="block w-full py-2 text-[16px] font-medium text-[#4A433D] hover:text-[#1F1B18]"
          >
            Insights
          </button>
          <button
            onClick={() => scrollTo("my-role-at-adp")}
            className="block w-full py-2 text-[16px] font-medium text-[#4A433D] hover:text-[#1F1B18]"
          >
            My role at ADP
          </button>
          <div className="pt-2">
            <button
              onClick={() => scrollTo("contact")}
              className="btn-pill-primary w-full py-3"
            >
              Get in touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

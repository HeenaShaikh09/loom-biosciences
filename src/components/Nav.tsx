import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";

const LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#technology", label: "Technology" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#impact", label: "Impact" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300 ${
        scrolled ? "border-inktext/10 bg-ink/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-container items-center gap-8 px-6 py-3">
        <a
          href="#top"
          className={`mr-auto flex items-center gap-2 font-mono text-[15px] tracking-[0.08em] transition-colors duration-300 ${
            scrolled ? "text-cream" : "text-inktext"
          }`}
          aria-label="Loom Biosciences home"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M4 4v20M10 4v20M16 4v20M22 4v20" stroke="#E8654F" strokeWidth="1.4" />
            <path d="M2 9h24M2 14h24M2 19h24" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
          </svg>
          <span>LOOM</span>
        </a>

        <nav className="hidden gap-7 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative pb-1 text-[15px] transition-colors duration-300 ${
                scrolled ? "text-mist hover:text-cream" : "text-ash hover:text-inktext"
              }`}
            >
              {l.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <MagneticButton href="#contact" small className="hidden md:inline-flex">
          Start a Program
        </MagneticButton>

        <button
          className="relative ml-auto h-5 w-[30px] md:hidden"
          aria-expanded={open}
          aria-controls="mobileMenu"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute left-0 right-0 top-0 h-px bg-inktext transition-transform duration-300 ${open ? "translate-y-[9px] rotate-45" : ""}`}
          />
          <span className={`absolute left-0 right-0 top-[9px] h-px bg-inktext transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span
            className={`absolute left-0 right-0 top-[18px] h-px bg-inktext transition-transform duration-300 ${open ? "-translate-y-[9px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        id="mobileMenu"
        className="overflow-hidden bg-ink-2 transition-[max-height] duration-300 md:hidden"
        style={{ maxHeight: open ? 420 : 0 }}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="block border-t border-cream/10 px-6 py-4 text-[16px] text-cream"
          >
            {l.label}
          </a>
        ))}
        <div className="px-6 py-4">
          <MagneticButton href="#contact" onClick={() => setOpen(false)} className="w-full text-cream">
            Start a Program
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}

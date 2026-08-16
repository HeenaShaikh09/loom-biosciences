export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-7 pt-16 text-mist">
      <div className="mx-auto flex max-w-container flex-col gap-12 md:flex-row md:justify-between">
        <a href="#top" className="flex items-center gap-2 font-mono text-[15px] tracking-[0.08em] text-cream" aria-label="Loom Biosciences home">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M4 4v20M10 4v20M16 4v20M22 4v20" stroke="#E8654F" strokeWidth="1.4" />
            <path d="M2 9h24M2 14h24M2 19h24" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
          </svg>
          <span>LOOM</span>
        </a>

        <div className="flex flex-wrap gap-14">
          <div>
            <h4 className="mb-4 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-cream">Company</h4>
            <a href="#platform" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Platform</a>
            <a href="#technology" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Technology</a>
            <a href="#capabilities" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Capabilities</a>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-cream">Programs</h4>
            <a href="#impact" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Impact</a>
            <a href="#contact" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Start a Program</a>
            <a href="mailto:contact@loombio.com" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Contact</a>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-cream">Legal</h4>
            <a href="#" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Privacy</a>
            <a href="#" className="mb-2.5 block text-[15px] transition-colors hover:text-cream">Terms</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-container justify-between border-t border-cream/10 pt-6 font-mono text-[13px]">
        <span>© 2026 Loom Biosciences, Inc.</span>
        <span>Boston, MA</span>
      </div>
    </footer>
  );
}

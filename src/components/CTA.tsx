import { useState } from "react";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3200);
  }

  return (
    <section
      id="contact"
      className="px-6 py-32 text-center text-cream"
      style={{
        background: "#2A2F35",
        backgroundImage:
          "radial-gradient(ellipse 700px 420px at 50% 0%, rgba(245,131,106,0.12), transparent 60%), radial-gradient(ellipse 500px 320px at 85% 100%, rgba(201,123,90,0.12), transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-[620px]">
        <Reveal>
          <p className="eyebrow eyebrow--dark">Start a Program</p>
          <h2 className="mb-1 text-cream">Let&rsquo;s map your genome&rsquo;s weave.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mb-10 mt-5 max-w-[44ch] text-[18px] leading-relaxed text-mist">
            Tell us about the program you&rsquo;re designing. Our team responds within two business days with next
            steps and a scoping call.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <form className="flex flex-wrap justify-center gap-3" onSubmit={handleSubmit}>
            <label htmlFor="email" className="visually-hidden">
              Work email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="cta-input min-w-[260px] flex-1 rounded-sm border border-cream/25 bg-transparent px-[18px] py-[15px] text-[16px] text-cream placeholder:text-mist focus:border-gold focus:outline-none"
            />
            <MagneticButton type="submit">
              {sent ? "Sent — thank you" : "Start a Conversation"}
            </MagneticButton>
          </form>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mt-6 text-[15px] text-mist">
            or write to{" "}
            <a href="mailto:contact@loombio.com" className="border-b border-gold-bright/40 text-gold-bright">
              contact@loombio.com
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

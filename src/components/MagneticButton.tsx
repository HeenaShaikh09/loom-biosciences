import { ReactNode, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface Props {
  href?: string;
  children: ReactNode;
  variant?: "gold" | "ghost";
  small?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export default function MagneticButton({
  href,
  children,
  variant = "gold",
  small = false,
  className = "",
  type,
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const base =
    "inline-flex items-center justify-center font-mono text-[14px] tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-300 rounded-full";
  const size = small ? "px-5 py-[10px] text-[13px]" : "px-7 py-[15px]";
  const look =
    variant === "gold"
      ? "bg-gold text-white shadow-[0_6px_18px_-8px_rgba(203,70,48,0.35)] hover:bg-gold-bright hover:shadow-[0_8px_20px_-8px_rgba(245,131,106,0.32)]"
      : "border border-inktext/20 bg-inktext/[0.04] backdrop-blur-sm hover:bg-inktext/10 hover:border-inktext/35";

  function handleMove(e: React.PointerEvent) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  }
  function handleLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0,0)";
  }

  const sharedProps = {
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    className: `${base} ${size} ${look} ${className}`,
    style: { transition: "transform .35s var(--ease), background-color .25s var(--ease)" },
  };

  if (type === "submit" || type === "button" || !href) {
    return (
      <button ref={ref as any} type={type ?? "button"} onClick={onClick} {...sharedProps}>
        <span>{children}</span>
      </button>
    );
  }

  return (
    <a ref={ref as any} href={href} onClick={onClick} {...sharedProps}>
      <span>{children}</span>
    </a>
  );
}

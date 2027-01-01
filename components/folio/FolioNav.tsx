"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Download, Menu, X, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/profile";

function LinkedInMark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubMark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.2 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.65.24 2.87.12 3.17.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.09.81 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.22.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

/** Custom Geometric Neon Data-Node Monogram Logo for Shashank Surwase */
function BrandMonogram() {
  return (
    <span className="relative w-9 h-9 flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 40 40" className="w-9 h-9 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="ssLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {/* Outer Cyber Hexagon Frame */}
        <polygon
          points="20,2 36,10.5 36,29.5 20,38 4,29.5 4,10.5"
          fill="rgba(6, 17, 42, 0.9)"
          stroke="url(#ssLogoGrad)"
          strokeWidth="1.6"
        />
        {/* Inner Glowing Accent Corner Nodes */}
        <circle cx="20" cy="2" r="1.8" fill="#38bdf8" />
        <circle cx="36" cy="29.5" r="1.8" fill="#a78bfa" />
        {/* Crisp Monogram Letters */}
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13.5"
          fontWeight="800"
          fontFamily="var(--font-jetbrains-mono), monospace"
          letterSpacing="-0.5"
        >
          SS
        </text>
      </svg>
    </span>
  );
}

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function FolioNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PROFILE.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-2 pointer-events-none">
      <div
        className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 h-13 rounded-2xl flex items-center justify-between gap-3 xl:gap-5 pointer-events-auto transition-all duration-300 backdrop-blur-xl"
        style={{
          background: scrolled ? "rgba(3, 10, 28, 0.90)" : "rgba(8, 19, 44, 0.66)",
          border: scrolled ? "1px solid rgba(56, 189, 248, 0.42)" : "1px solid rgba(56, 189, 248, 0.25)",
          boxShadow: scrolled
            ? "0 12px 34px rgba(2, 6, 23, 0.65), 0 0 24px rgba(56, 189, 248, 0.14)"
            : "0 6px 24px rgba(2, 6, 23, 0.45)",
        }}
      >
        {/* Left: Redesigned Cyber-Hex Monogram Logo + Name + Role */}
        <a href="#top" className="flex items-center gap-2.5 min-w-0 flex-shrink-0 group pr-1 xl:pr-3">
          <BrandMonogram />
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="fo-ink text-[14.5px] font-bold tracking-tight truncate group-hover:text-sky-300 transition-colors">
                {PROFILE.name}
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" title="Available" />
            </div>
            <div className="hidden sm:block text-[10px] mono uppercase tracking-wider text-cyan-300/85 truncate">
              Data &amp; Analytics Engineer
            </div>
          </div>
        </a>

        {/* Center: Well-Spaced Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="fo-navlink !text-[13.5px] !px-2.5 xl:!px-3 !py-1.5 whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right: GitHub + LinkedIn + Email + Phone Number + Resume + Let's Connect */}
        <div className="hidden md:flex items-center gap-1.5 flex-shrink-0 pl-1">
          <a
            href={PROFILE.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "rgba(6, 15, 36, 0.65)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <GithubMark />
          </a>
          <a
            href={PROFILE.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "rgba(6, 15, 36, 0.65)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <LinkedInMark />
          </a>
          <a
            href={PROFILE.emailHref}
            aria-label="Email"
            title={PROFILE.email}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "rgba(6, 15, 36, 0.65)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <Mail size={14} />
          </a>
          <button
            type="button"
            onClick={handleCopyPhone}
            title={`Click to copy ${PROFILE.phone}`}
            aria-label={`Copy phone number ${PROFILE.phone}`}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[11.5px] font-medium mono cursor-pointer transition-all hover:border-emerald-400/70"
            style={{
              background: "rgba(6, 15, 36, 0.65)",
              border: copiedPhone ? "1px solid rgba(52, 211, 153, 0.65)" : "1px solid var(--fo-border)",
              color: copiedPhone ? "#34d399" : "var(--fo-ink)",
            }}
          >
            {copiedPhone ? <Check size={12} className="text-emerald-400" /> : <Phone size={12} className="text-emerald-400" />}
            <span className="hidden xl:inline">{copiedPhone ? "Copied!" : PROFILE.phone}</span>
          </button>

          <a
            href={PROFILE.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="fo-btn-light !py-1.5 !px-3 !text-[12px] !rounded-full ml-1 whitespace-nowrap"
          >
            <Download size={13} /> Resume
          </a>
          <a
            href="#contact"
            className="fo-btn !py-1.5 !px-3 !text-[12px] !rounded-full whitespace-nowrap"
          >
            Let&apos;s Connect <ArrowRight size={13} />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="fo-ink p-1.5"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden max-w-[1560px] mx-auto mt-2 px-5 pb-4 pt-2 space-y-1.5 rounded-2xl backdrop-blur-xl pointer-events-auto"
          style={{
            background: "rgba(3, 10, 28, 0.94)",
            border: "1px solid rgba(56, 189, 248, 0.32)",
          }}
        >
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block fo-navlink text-[14.5px] py-1.5">
              {l.label}
            </a>
          ))}
          <div className="pt-1 text-[12.5px] mono text-emerald-400 flex items-center gap-2">
            <Phone size={13} /> <span>{PROFILE.phone}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a href={PROFILE.resumeHref} target="_blank" rel="noopener noreferrer" className="fo-btn-light !py-1.5 !px-4 !text-[12.5px] !rounded-full">
              <Download size={13} /> Resume
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="fo-btn !py-1.5 !px-4 !text-[12.5px] !rounded-full">
              Let&apos;s Connect <ArrowRight size={13} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";
import { useEffect, useState } from "react";
import { Download, Menu, X, Mail } from "lucide-react";
import { PROFILE } from "@/lib/profile";

function LinkedInMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.2 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.65.24 2.87.12 3.17.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.09.81 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.22.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "var(--fo-nav-scrolled)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--fo-border)" : "1px solid transparent",
        boxShadow: scrolled ? "0 8px 32px rgba(2, 6, 23, 0.35)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 min-w-0 group">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-bold flex-shrink-0 mono transition-shadow group-hover:shadow-[0_0_18px_rgba(56,189,248,0.5)]"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
              color: "#fff",
              border: "1px solid rgba(56, 189, 248, 0.45)",
            }}
          >
            SS
          </span>
          <span className="fo-ink text-[15.5px] font-bold tracking-tight truncate">{PROFILE.name}</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="fo-navlink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={PROFILE.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <GithubMark />
          </a>
          <a
            href={PROFILE.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <LinkedInMark />
          </a>
          <a
            href={PROFILE.emailHref}
            aria-label="Email"
            title="Email"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)]"
            style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
          >
            <Mail size={15} />
          </a>
          <a
            href={PROFILE.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="fo-btn !py-2 !px-3.5 !text-[12.5px] !rounded-full ml-1"
          >
            <Download size={14} /> Resume
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="fo-ink p-2"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden px-5 pb-5 pt-2 space-y-2 backdrop-blur-xl"
          style={{ background: "var(--fo-nav-scrolled)", borderBottom: "1px solid var(--fo-border)" }}
        >
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block fo-navlink text-[15px] py-1.5">
              {l.label}
            </a>
          ))}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a href={PROFILE.resumeHref} target="_blank" rel="noopener noreferrer" className="fo-btn !py-2 !px-4 !text-[12.5px] !rounded-full">
              <Download size={13} /> Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";
import React, { useState } from "react";
import {
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Send,
  CheckCircle2,
  Mail,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";
import OrbitalEarthBackdrop from "@/components/folio/OrbitalEarthBackdrop";

const LOGO = "/Portfolio/logos";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

interface SubmittedMessageData {
  refId: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export default function FolioContact() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedMessageData | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = () => {
    const errs: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your name (at least 2 characters).";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (formData.phone.trim() && !/^[0-9+() -]{8,16}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please enter your message (at least 10 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    setIsSubmitting(true);

    const refId = `SS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Portfolio Contact from ${formData.fullName.trim()} (Ref: ${refId})`,
          _template: "table",
          _captcha: "false",
          "Reference ID": refId,
          "Full Name": formData.fullName.trim(),
          "Email Address": formData.email.trim(),
          "Phone Number": formData.phone.trim() || "Not provided",
          Message: formData.message.trim(),
          "Submitted At (IST)": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || payload?.success === "false" || payload?.success === false) {
        throw new Error(payload?.message || "Unable to deliver right now.");
      }

      setSubmittedData({
        refId,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      });
    } catch {
      setSubmitError(
        `Could not reach the mail relay right now. Please email directly at ${PROFILE.email} or use WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", message: "" });
    setErrors({});
    setSubmitError(null);
    setSubmittedData(null);
  };

  const whatsappHref = `https://wa.me/${PROFILE.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello Shashank, I saw your portfolio and would like to connect."
  )}`;

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Connect: ${formData.fullName || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || "-"}\n\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20"
      style={{
        background: "linear-gradient(160deg, #020617 0%, #050b1a 65%, #030816 100%)",
        borderTop: "1px solid var(--fo-border)",
      }}
    >
      {/* Interactive Holographic Orbital Earth & HUD Telemetry on Right/Bottom-Right */}
      <OrbitalEarthBackdrop />

      {/* Widescreen 16:9 Grid: Left Glassmorphism Contact Card + Open Right Earth Space */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT COLUMN: Single Sleek Glassmorphism Card (Badge, Big Headline, Badges & Form) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div
              className="rounded-3xl p-6 sm:p-8"
              style={{
                background: "rgba(5, 13, 34, 0.78)",
                border: "1px solid rgba(56, 189, 248, 0.36)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow:
                  "0 0 38px rgba(14, 165, 233, 0.16), 0 20px 50px rgba(2, 6, 23, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
              }}
            >
              {/* Status Kicker Badge */}
              <div
                className="inline-flex items-center gap-2 mono text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full"
                style={{
                  background: "rgba(6, 182, 212, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  color: "#38bdf8",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                CONTACT &amp; COLLABORATION
              </div>

              {/* Big Highlighted Headline */}
              <h2 className="mt-4 text-[30px] sm:text-[38px] xl:text-[42px] font-extrabold leading-[1.1] tracking-tight fo-ink">
                Let&apos;s Build Something{" "}
                <span className="fo-gradient-text block sm:inline">Amazing Together.</span>
              </h2>

              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed fo-body">
                Open to Data Engineering, Analytics Engineering, and challenging technology opportunities. Reach out for projects, partnerships, or team roles.
              </p>

              {/* Contact Detail Pill Badges */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {/* Email Badge + Copy */}
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  title="Copy email address"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12.5px] font-medium transition-all cursor-pointer hover:border-sky-400"
                  style={{
                    background: "rgba(8, 19, 44, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    color: "#f8fafc",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${LOGO}/gmail.svg`} alt="" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
                  <span className="mono text-[12px]">{PROFILE.email}</span>
                  {copiedField === "email" ? (
                    <Check size={13} className="text-emerald-400" />
                  ) : (
                    <Copy size={12} className="text-slate-400" />
                  )}
                </button>

                {/* Phone / WhatsApp Badge + Copy */}
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  title="Copy phone number"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12.5px] font-medium transition-all cursor-pointer hover:border-emerald-400"
                  style={{
                    background: "rgba(8, 19, 44, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    color: "#f8fafc",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${LOGO}/whatsapp.svg`} alt="" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
                  <span className="mono text-[12px]">{PROFILE.phone}</span>
                  {copiedField === "phone" ? (
                    <Check size={13} className="text-emerald-400" />
                  ) : (
                    <Copy size={12} className="text-slate-400" />
                  )}
                </button>

                {/* LinkedIn Pill */}
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-medium transition-all hover:border-sky-400"
                  style={{
                    background: "rgba(8, 19, 44, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    color: "#e2e8f0",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${LOGO}/linkedin.svg`} alt="" width={14} height={14} style={{ width: 14, height: 14, objectFit: "contain" }} />
                  <span>LinkedIn</span>
                  <ExternalLink size={11} className="text-sky-400" />
                </a>

                {/* GitHub Pill */}
                <a
                  href={PROFILE.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-medium transition-all hover:border-sky-400"
                  style={{
                    background: "rgba(8, 19, 44, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.28)",
                    color: "#e2e8f0",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${LOGO}/github.svg`} alt="" width={14} height={14} style={{ width: 14, height: 14, objectFit: "contain" }} />
                  <span>GitHub</span>
                  <ExternalLink size={11} className="text-sky-400" />
                </a>

                {/* WhatsApp Chat Direct Pill */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20"
                  style={{
                    background: "rgba(16, 185, 129, 0.12)",
                    border: "1px solid rgba(16, 185, 129, 0.36)",
                  }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp Chat</span>
                </a>

                {/* Location Pill */}
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-medium text-slate-300"
                  style={{
                    background: "rgba(8, 19, 44, 0.65)",
                    border: "1px solid rgba(148, 163, 184, 0.22)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <MapPin size={12} className="text-sky-400" />
                  <span>Pune / Nagpur · Remote &amp; Hybrid</span>
                </span>
              </div>

              {/* Divider */}
              <div className="my-5" style={{ borderTop: "1px solid rgba(56, 189, 248, 0.18)" }} />

              {/* Compact Interactive Message Form */}
              {submittedData ? (
                <div className="py-4 text-center space-y-4">
                  <div
                    className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
                    style={{
                      background: "rgba(16, 185, 129, 0.14)",
                      border: "1px solid rgba(16, 185, 129, 0.38)",
                      color: "#10b981",
                    }}
                  >
                    <CheckCircle2 size={24} />
                  </div>

                  <div>
                    <h3 className="text-[20px] font-bold fo-ink">Message Sent Successfully</h3>
                    <p className="text-[13.5px] fo-muted mt-1">
                      Thank you, <strong className="fo-ink">{submittedData.fullName}</strong>. Forwarded directly to my inbox.
                    </p>
                  </div>

                  <div
                    className="p-3.5 rounded-xl text-left space-y-2"
                    style={{ background: "rgba(2, 6, 23, 0.55)", border: "1px solid var(--fo-border)" }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--fo-accent)" }}>
                        Direct Inbox Delivery
                      </span>
                      <span
                        className="mono text-[11px] font-semibold px-2 py-0.5 rounded fo-muted"
                        style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
                      >
                        Ref: {submittedData.refId}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[12.5px] mono font-semibold fo-ink">
                      <Mail size={14} style={{ color: "var(--fo-accent)" }} className="flex-shrink-0" />
                      <span>{PROFILE.email}</span>
                    </div>

                    <div className="text-[12px] fo-muted">
                      <strong className="fo-ink">From:</strong> {submittedData.email}
                      {submittedData.phone ? ` · ${submittedData.phone}` : ""}
                    </div>
                  </div>

                  <button type="button" onClick={handleReset} className="fo-btn w-full justify-center">
                    ← Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="contact-name" className="block text-[12px] font-semibold fo-ink mb-1">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.fullName ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                        }}
                      />
                      {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[12px] font-semibold fo-ink mb-1">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.email ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                        }}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-[12px] font-semibold fo-ink mb-1">
                        Phone <span className="fo-muted font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.phone ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                        }}
                      />
                      {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[12px] font-semibold fo-ink mb-1">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about a role, data engineering project, or question..."
                      className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all resize-none"
                      style={{
                        background: "rgba(2, 6, 23, 0.58)",
                        border: `1px solid ${errors.message ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                      }}
                    />
                    {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div
                      className="p-3 rounded-xl flex items-start justify-between gap-3 text-[12px]"
                      style={{
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.35)",
                        color: "#fca5a5",
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                      <a href={mailtoFallbackHref} className="underline font-semibold flex-shrink-0">
                        Open Email App
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="fo-btn w-full justify-center !py-2.5 !text-[14px] disabled:opacity-65 cursor-pointer !rounded-xl"
                  >
                    {isSubmitting ? (
                      "Sending Message..."
                    ) : (
                      <>
                        Send Message <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Deliberately Open Showcase Window for the Holographic Earth & Telemetry HUD */}
          <div className="hidden lg:block lg:col-span-6 min-h-[420px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

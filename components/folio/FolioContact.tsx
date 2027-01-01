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
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background: "var(--fo-bg-soft)",
        borderTop: "1px solid var(--fo-border)",
      }}
    >
      <OrbitalEarthBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="fo-kicker">Connect With Me</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold mt-1">Get in Touch</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-3 text-[16.5px] sm:text-[18px] font-semibold fo-gradient-text">
            Let&apos;s build something together.
          </p>
          <p className="mt-2 text-[15.5px] fo-muted leading-relaxed">
            Open to full-time Data Engineering / Analytics Engineering roles and consulting projects. Send a direct message or reach out via email, WhatsApp, LinkedIn, or GitHub.
          </p>
        </div>

        {/* Two-column layout: Direct Details (2 cols) + Connect Form (3 cols) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Left Column: Existing Contact Details + WhatsApp + Location */}
          <div className="lg:col-span-2 space-y-4">
            {/* 1. Email */}
            <div
              className="fo-card p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-3 transition-all hover:shadow-md"
              style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${LOGO}/gmail.svg`}
                    alt="Email"
                    width={20}
                    height={20}
                    style={{ width: 20, height: 20, objectFit: "contain" }}
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-widest uppercase fo-muted">Email</span>
                  <span className="block fo-ink text-[14px] font-semibold truncate mt-0.5 select-all">
                    {PROFILE.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email")}
                title="Copy email address"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium flex-shrink-0 transition-all cursor-pointer"
                style={{
                  background: "var(--fo-bg-soft)",
                  border: "1px solid var(--fo-border)",
                  color: copiedField === "email" ? "#16a34a" : "var(--fo-ink)",
                }}
              >
                {copiedField === "email" ? (
                  <>
                    <Check size={14} className="text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="fo-muted" />
                    <span className="fo-muted">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* 2. Phone / WhatsApp */}
            <div
              className="fo-card p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-3 transition-all hover:shadow-md"
              style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${LOGO}/whatsapp.svg`}
                    alt="WhatsApp"
                    width={20}
                    height={20}
                    style={{ width: 20, height: 20, objectFit: "contain" }}
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-widest uppercase fo-muted">
                    Phone / WhatsApp
                  </span>
                  <span className="block fo-ink text-[14px] font-semibold truncate mt-0.5 select-all">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                title="Copy phone number"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium flex-shrink-0 transition-all cursor-pointer"
                style={{
                  background: "var(--fo-bg-soft)",
                  border: "1px solid var(--fo-border)",
                  color: copiedField === "phone" ? "#16a34a" : "var(--fo-ink)",
                }}
              >
                {copiedField === "phone" ? (
                  <>
                    <Check size={14} className="text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="fo-muted" />
                    <span className="fo-muted">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* 3. LinkedIn */}
            <a
              href={PROFILE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="fo-card fo-card-hover p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-3 transition-all hover:shadow-md group cursor-pointer"
              style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${LOGO}/linkedin.svg`}
                    alt="LinkedIn"
                    width={20}
                    height={20}
                    style={{ width: 20, height: 20, objectFit: "contain" }}
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-widest uppercase fo-muted">LinkedIn</span>
                  <span className="block fo-ink text-[14.5px] font-semibold truncate mt-0.5 group-hover:text-[var(--fo-accent)] transition-colors">
                    Shashank Surwase
                  </span>
                </div>
              </div>

              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-[var(--fo-muted)] group-hover:text-[var(--fo-accent)] group-hover:bg-[var(--fo-accent-soft)] transition-all"
                style={{ border: "1px solid var(--fo-border)" }}
              >
                <ExternalLink size={15} />
              </span>
            </a>

            {/* 4. GitHub */}
            <a
              href={PROFILE.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="fo-card fo-card-hover p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-3 transition-all hover:shadow-md group cursor-pointer"
              style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${LOGO}/github.svg`}
                    alt="GitHub"
                    width={20}
                    height={20}
                    style={{ width: 20, height: 20, objectFit: "contain" }}
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-widest uppercase fo-muted">GitHub</span>
                  <span className="block fo-ink text-[14.5px] font-semibold truncate mt-0.5 group-hover:text-[var(--fo-accent)] transition-colors">
                    ShashankSurwase
                  </span>
                </div>
              </div>

              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-[var(--fo-muted)] group-hover:text-[var(--fo-accent)] group-hover:bg-[var(--fo-accent-soft)] transition-all"
                style={{ border: "1px solid var(--fo-border)" }}
              >
                <ExternalLink size={15} />
              </span>
            </a>

            {/* 5. Quick WhatsApp Action + Pune Location Pill */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13.5px] font-semibold transition-colors shadow-sm"
            >
              <MessageCircle size={16} />
              <span>Connect on WhatsApp</span>
            </a>

            <div
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-[13px] font-medium"
              style={{
                background: "var(--fo-card)",
                border: "1px solid var(--fo-border)",
                color: "var(--fo-ink)",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
              <MapPin size={15} className="text-[var(--fo-accent)] flex-shrink-0" />
              <span>Based in Pune, India · Remote &amp; Hybrid</span>
            </div>
          </div>

          {/* Right Column: Connect With Me Direct Form */}
          <div className="lg:col-span-3">
            <div
              className="fo-card p-6 sm:p-8 rounded-2xl"
              style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
            >
              {submittedData ? (
                <div className="py-6 text-center space-y-5">
                  <div
                    className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
                    style={{
                      background: "rgba(16, 185, 129, 0.12)",
                      border: "1px solid rgba(16, 185, 129, 0.35)",
                      color: "#10b981",
                    }}
                  >
                    <CheckCircle2 size={28} />
                  </div>

                  <div>
                    <h3 className="text-[22px] font-bold fo-ink">Message Sent Successfully</h3>
                    <p className="text-[14px] fo-muted mt-1.5">
                      Thank you, <strong className="fo-ink">{submittedData.fullName}</strong>. Your message has been forwarded directly to my inbox.
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-xl text-left space-y-2.5"
                    style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--fo-accent)" }}>
                        Direct Inbox Delivery
                      </span>
                      <span
                        className="mono text-[11.5px] font-semibold px-2 py-0.5 rounded fo-muted"
                        style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
                      >
                        Ref: {submittedData.refId}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-2 text-[13px] mono font-semibold break-all p-2.5 rounded-lg fo-ink"
                      style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
                    >
                      <Mail size={15} style={{ color: "var(--fo-accent)" }} className="flex-shrink-0" />
                      <span>{PROFILE.email}</span>
                    </div>

                    <div className="text-[12.5px] fo-muted space-y-1 pt-1">
                      <div>
                        <strong className="fo-ink">From:</strong> {submittedData.email}
                        {submittedData.phone ? ` · ${submittedData.phone}` : ""}
                      </div>
                      <div className="line-clamp-2">
                        <strong className="fo-ink">Message:</strong> {submittedData.message}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="fo-btn w-full justify-center"
                  >
                    ← Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-[21px] sm:text-[23px] font-bold fo-ink">Send Me a Message</h3>
                    <p className="text-[13px] fo-muted mt-1">
                      Drop your details and message below — it goes straight to my email inbox.
                    </p>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-[12.5px] font-semibold fo-ink mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ananya Kulkarni"
                      className="w-full px-4 py-2.5 rounded-xl text-[14px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                      style={{
                        background: "var(--fo-bg-soft)",
                        border: `1px solid ${errors.fullName ? "#ef4444" : "var(--fo-border)"}`,
                      }}
                    />
                    {errors.fullName && <p className="text-[12px] text-red-500 mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-[12.5px] font-semibold fo-ink mb-1.5">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 rounded-xl text-[14px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "var(--fo-bg-soft)",
                          border: `1px solid ${errors.email ? "#ef4444" : "var(--fo-border)"}`,
                        }}
                      />
                      {errors.email && <p className="text-[12px] text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-[12.5px] font-semibold fo-ink mb-1.5">
                        Phone <span className="fo-muted font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl text-[14px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "var(--fo-bg-soft)",
                          border: `1px solid ${errors.phone ? "#ef4444" : "var(--fo-border)"}`,
                        }}
                      />
                      {errors.phone && <p className="text-[12px] text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-[12.5px] font-semibold fo-ink mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about a role, data engineering project, or question..."
                      className="w-full px-4 py-2.5 rounded-xl text-[14px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all resize-none"
                      style={{
                        background: "var(--fo-bg-soft)",
                        border: `1px solid ${errors.message ? "#ef4444" : "var(--fo-border)"}`,
                      }}
                    />
                    {errors.message && <p className="text-[12px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div
                      className="p-3.5 rounded-xl flex items-start justify-between gap-3 text-[12.5px]"
                      style={{
                        background: "rgba(239, 68, 68, 0.08)",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        color: "#ef4444",
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                      <a
                        href={mailtoFallbackHref}
                        className="underline font-semibold flex-shrink-0"
                      >
                        Open Email App
                      </a>
                    </div>
                  )}

                  {/* Direct Routing Pill */}
                  <div
                    className="p-3 rounded-xl flex items-center justify-between text-[12px] flex-wrap gap-2"
                    style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                  >
                    <span className="fo-muted font-medium">Direct Delivery:</span>
                    <span className="mono font-semibold flex items-center gap-1.5 break-all" style={{ color: "var(--fo-accent)" }}>
                      <Mail size={14} className="flex-shrink-0" />
                      <span>{PROFILE.email}</span>
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="fo-btn w-full justify-center !py-3 !text-[14px] disabled:opacity-65 cursor-pointer"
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
        </div>
      </div>
    </section>
  );
}

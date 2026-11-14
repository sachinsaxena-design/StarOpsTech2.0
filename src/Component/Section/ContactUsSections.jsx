import React, { useState, useEffect, useCallback } from "react";
import bgvideo from "../../assets/video2.mp4";

const VIDEO_URL = bgvideo;
const EMAIL = "contact@staropstech.com";

const POINTS = [
  "Excellent Team",
  "Effective Delivery",
  "Quality Efforts",
  "Genuineness and Commitment",
  "Source Code Authorization",
  "Non-Disclosure Agreement",
  "No Lock-In Contract",
  "Agile & DevOps Implementation",
  "Clean Code",
  "Fast and Easy On-boarding",
  "Total Control Over the Code",
];

const FIELDS = [
  { name: "fullName", label: "Full name", type: "text", placeholder: "Enter your full name", autoComplete: "name", required: true },
  { name: "mobile", label: "Mobile No", type: "tel", placeholder: "Enter your mobile no", autoComplete: "tel", inputMode: "tel", required: true },
  { name: "country", label: "Country", type: "text", placeholder: "Enter your Country", autoComplete: "country-name", required: true },
  { name: "email", label: "Email address", type: "email", placeholder: "Enter your email", autoComplete: "email", required: true },
];

const EMPTY_FORM = { fullName: "", mobile: "", country: "", email: "", message: "" };

const inputCls =
  "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";

/* ---------- discovery call: pre-filled email ---------- */
const MAIL_SUBJECT = "Discovery Call Request - StarOps Technologies";

function buildMailBody(form) {
  // uses whatever the visitor already typed in the form, so they don't have to retype it
  const line = (label, value) => `${label}: ${value || ""}`;
  return [
    "Hello StarOps Team,",
    "",
    "I would like to book a discovery call to discuss my project.",
    "",
    line("Name", form.fullName),
    line("Mobile", form.mobile),
    line("Country", form.country),
    line("Email", form.email),
    "",
    "Project details:",
    form.message || "",
    "",
    "Preferred date and time for the call:",
    "",
    "",
    "Thank you,",
    form.fullName || "",
  ].join("\n");
}

function openDiscoveryMail(form) {
  const subject = encodeURIComponent(MAIL_SUBJECT);
  const body = encodeURIComponent(buildMailBody(form));

  // phones: let the default mail app handle it. Desktop: open Gmail compose directly.
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    return;
  }
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${subject}&body=${body}`;
  window.open(gmail, "_blank", "noopener,noreferrer");
}

/* ---------- toast ---------- */
const toastCss = `
@keyframes cu-toast-in{from{opacity:0;transform:translate3d(0,-12px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
.cu-toast{animation:cu-toast-in .35s ease-out both}
@keyframes cu-toast-bar{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.cu-toast-bar{transform-origin:left;animation:cu-toast-bar var(--dur) linear forwards}
@media (prefers-reduced-motion: reduce){.cu-toast,.cu-toast-bar{animation:none}}
`;

const TOAST_MS = 4500;

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, TOAST_MS);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;
  const ok = toast.type === "success";

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex justify-center px-4 sm:top-6">
      <style>{toastCss}</style>
      <div
        key={toast.id}
        role={ok ? "status" : "alert"}
        aria-live={ok ? "polite" : "assertive"}
        className="cu-toast pointer-events-auto relative flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-xl bg-white p-4 pr-10 text-neutral-900 shadow-2xl shadow-black/40"
      >
        <span
          className={`mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full text-white ${ok ? "bg-green-600" : "bg-red-600"}`}
          aria-hidden="true"
        >
          {ok ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 6v7M12 18h.01" />
            </svg>
          )}
        </span>

        <div className="min-w-0">
          <p className="text-sm font-medium">{toast.title}</p>
          <p className="mt-0.5 text-xs leading-snug text-neutral-600">{toast.message}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="absolute right-2.5 top-2.5 rounded-full p-1 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* time-remaining bar */}
        <span
          className={`cu-toast-bar absolute bottom-0 left-0 h-0.5 w-full ${ok ? "bg-green-600" : "bg-red-600"}`}
          style={{ "--dur": `${TOAST_MS}ms` }}
        />
      </div>
    </div>
  );
}

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ContactUs({ onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const closeToast = useCallback(() => setToast(null), []);
  const showToast = (type, title, message) =>
    setToast({ id: Date.now(), type, title, message });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      if (onSubmit) await onSubmit(form);
      else console.log("Contact form:", form); // TODO: connect your API / EmailJS / backend here
      setForm(EMPTY_FORM);
      showToast("success", "Message sent", "Thanks! We’ll get back to you soon.");
    } catch {
      showToast("error", "Could not send", "Something went wrong. Please try again or email us directly.");
    } finally {
      setStatus("idle");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0c10] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8"
    >
      <Toast toast={toast} onClose={closeToast} />

      {/* Background video */}
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

      <div className="mx-auto w-full max-w-4xl">
        {/* Heading */}
        <div className="mx-auto mb-7 max-w-md text-center sm:mb-9">
          <p className="inline-flex items-center gap-2 text-sm font-medium">
            
            Connect with Us
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
            Tell us about your project, and our team will get back to you to discuss how we can help.
          </p>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-8 lg:gap-10">
          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl bg-[#f4f4f4] p-4 text-neutral-900 shadow-2xl shadow-black/30 sm:p-5"
          >
            <h2 className="mb-4 text-xl font-medium tracking-tight sm:text-2xl">Let’s work together</h2>

            <div className="space-y-3">
              {FIELDS.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="mb-1 block text-[11px] font-medium sm:text-xs">
                    {f.label}
                    {f.required && "*"}
                  </label>
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    value={form[f.name]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    inputMode={f.inputMode}
                    required={f.required}
                    className={inputCls}
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="mb-1 block text-[11px] font-medium sm:text-xs">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us the purpose"
                  className={`${inputCls} resize-y`}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-2.5 text-[13px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending..." : "Submit"}
              </button>

              <div className="text-xs">
                <p className="text-neutral-500">Do you prefer email?</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-0.5 inline-flex items-center gap-2 text-xs font-medium text-neutral-900 hover:opacity-70"
                  aria-label="Copy email address"
                >
                  {EMAIL}
                  {copied ? (
                    <span className="text-xs font-normal text-green-600">Copied!</span>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                      <path d="M16 1H6a2 2 0 0 0-2 2v12h2V3h10V1zm3 4H10a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H10V7h9v14z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Info column */}
          <div className="md:pt-1">
            <h3 className="text-xl font-medium leading-tight tracking-tight sm:text-2xl">
              We Delivering Customer <br className="hidden sm:block" />
              Success
            </h3>
            <p className="mt-3 text-xs font-medium leading-snug text-white/90">
              Building Software-As-A-Service (SaaS) Products Requires A Unique Approach
            </p>

            <ul className="mt-4 space-y-2 text-xs sm:text-[13px]">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-white" />
                  {p}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => openDiscoveryMail(form)}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-1 pl-4 pr-1 text-xs font-medium text-black transition hover:-translate-y-0.5"
            >
              Book a discovery call
              <span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white transition group-hover:translate-x-0.5">
                <ArrowIcon className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
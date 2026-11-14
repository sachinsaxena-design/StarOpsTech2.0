import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------
   Career application page
   Route:  <Route path="/career" element={<Career />} />
   Backend: set SUBMIT_URL to your API endpoint (multipart/form-data).
            While it is empty the form only simulates a successful send.
------------------------------------------------------------------- */
const SUBMIT_URL = "";
const MAX_FILE_MB = 5;
const ALLOWED_EXT = ["pdf", "doc", "docx"];

const AREAS = [
  { id: "web", title: "Web Development", desc: "Dynamic web solutions and web apps." },
  { id: "mobile", title: "Mobile Development", desc: "Innovative Android & iOS apps." },
  { id: "devops", title: "DevOps", desc: "CI/CD, cloud and reliable infrastructure." },
  { id: "product", title: "Product", desc: "Product engineering and strategy." },
  { id: "consulting", title: "IT Consulting", desc: "Advisory, architecture and delivery." },
  { id: "saas", title: "SaaS", desc: "Building and scaling SaaS products." },
];

const SKILLS = [
  "React Js", "Next.Js", "Python", "Django", "Flutter", "DevOps",
  "Node.Js", "UI/UX Design", "QA / Testing", "Project Management",
];

const EXPERIENCE = ["Fresher", "0 – 1 year", "1 – 3 years", "3 – 5 years", "5+ years"];
const JOB_TYPES = ["Full-time", "Internship", "Contract"];

const PERKS = [
  ["Real projects", "Ship work for real clients from week one."],
  ["Learn fast", "Mentorship from engineers who love the craft."],
  ["Flexible growth", "Move across web, mobile, DevOps and product."],
];

const INITIAL = {
  area: "",
  jobType: "Full-time",
  skills: [],
  name: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  link: "",
  message: "",
  consent: false,
};

/* ---------- small building blocks ---------- */

const inputCls = (err) =>
  `w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder-white/30 outline-none transition focus:bg-white/[0.07] focus:ring-2 ${
    err
      ? "border-red-400/70 focus:ring-red-400/30"
      : "border-white/10 hover:border-white/25 focus:border-white/40 focus:ring-blue-400/30"
  }`;

function Field({ label, error, optional, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-center justify-between text-sm font-medium text-white/80">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-white/35">Optional</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function SectionTitle({ n, title, hint }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-black">
        {n}
      </span>
      <div>
        <h2 className="text-lg font-medium leading-8 tracking-tight">{title}</h2>
        {hint && <p className="text-sm text-white/50">{hint}</p>}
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

function CheckIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

/* ---------- resume upload ---------- */

function ResumeUpload({ file, onChange, error }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  const pick = (f) => f && onChange(f);

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          pick(e.dataTransfer.files?.[0]);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition ${
          drag
            ? "border-blue-300 bg-blue-400/10"
            : error
            ? "border-red-400/70 bg-red-400/5"
            : "border-white/20 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.06]"
        }`}
      >
        <input
          ref={inputRef}
          id="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0])}
        />
        {file ? (
          <div className="flex w-full max-w-sm items-center gap-3 text-left">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-black">
              <CheckIcon />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{file.name}</span>
              <span className="text-xs text-white/50">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70 transition hover:bg-white hover:text-black"
            >
              Remove
            </button>
          </div>
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/60" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            <p className="mt-3 text-sm font-medium">
              Drag &amp; drop your resume, or <span className="underline underline-offset-4">browse</span>
            </p>
            <p className="mt-1 text-xs text-white/40">PDF, DOC or DOCX · up to {MAX_FILE_MB} MB</p>
          </>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- page ---------- */

export default function Career() {
  const [form, setForm] = useState(INITIAL);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const toggleSkill = (s) =>
    set("skills", form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s]);

  const setResumeFile = (f) => {
    if (!f) {
      setResume(null);
      return;
    }
    const ext = f.name.split(".").pop().toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) {
      setErrors((e) => ({ ...e, resume: "Please upload a PDF, DOC or DOCX file." }));
      return;
    }
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setErrors((e) => ({ ...e, resume: `File is larger than ${MAX_FILE_MB} MB.` }));
      return;
    }
    setErrors((e) => ({ ...e, resume: undefined }));
    setResume(f);
  };

  const validate = () => {
    const e = {};
    if (!form.area) e.area = "Choose the area you want to work in.";
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid phone number.";
    if (!form.location.trim()) e.location = "Tell us where you are based.";
    if (!form.experience) e.experience = "Select your experience level.";
    if (form.link && !/^https?:\/\/\S+\.\S+/.test(form.link)) e.link = "Enter a full link starting with http(s)://";
    if (!resume) e.resume = "Please attach your resume.";
    if (!form.consent) e.consent = "Please accept to continue.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.querySelector("[data-error='true']");
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setStatus("sending");
    try {
      const data = new FormData();
      const area = AREAS.find((a) => a.id === form.area);
      data.append("area", area?.title || form.area);
      data.append("jobType", form.jobType);
      data.append("skills", form.skills.join(", "));
      ["name", "email", "phone", "location", "experience", "link", "message"].forEach((k) =>
        data.append(k, form[k])
      );
      data.append("resume", resume);

      if (SUBMIT_URL) {
        const res = await fetch(SUBMIT_URL, { method: "POST", body: data });
        if (!res.ok) throw new Error("Request failed");
      } else {
        await new Promise((r) => setTimeout(r, 900)); // simulated request
      }
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setForm(INITIAL);
    setResume(null);
    setErrors({});
    setStatus("idle");
  };

  const progress = useMemo(() => {
    const checks = [
      form.area,
      form.name.trim(),
      form.email.trim(),
      form.phone.trim(),
      form.location.trim(),
      form.experience,
      resume,
      form.consent,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [form, resume]);

  const err = (k) => (errors[k] ? { "data-error": "true" } : {});

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#060608] text-white">
      {/* background glow + grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgba(60,90,200,0.28),transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36">
        {/* ---------- hero ---------- */}
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-white/80">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            We are hiring
          </span>
          <h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Build the future <br className="hidden sm:block" />
            with <span className="bg-gradient-to-r from-blue-300 via-white to-blue-200 bg-clip-text text-transparent">StarOps</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Pick the service you want to grow in, tell us about yourself and attach your resume. Our team reviews every application personally.
          </p>
        </header>

        {status === "done" ? (
          /* ---------- success ---------- */
          <section className="mx-auto mt-14 max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur sm:p-12">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-400 text-black">
              <CheckIcon className="h-8 w-8" />
            </span>
            <h2 className="mt-6 text-2xl font-medium tracking-tight sm:text-3xl">Application received!</h2>
            <p className="mt-3 text-white/60">
              Thanks {form.name.split(" ")[0]}, we will review your profile for{" "}
              <span className="text-white">{AREAS.find((a) => a.id === form.area)?.title}</span> and get back to you at{" "}
              <span className="break-all text-white">{form.email}</span>.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:-translate-y-0.5">
                Back to home
              </Link>
              <button
                type="button"
                onClick={reset}
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Submit another
              </button>
            </div>
          </section>
        ) : (
          <div className="mt-14 grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
            {/* ---------- side info ---------- */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                <p className="text-sm text-white/50">Application progress</p>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-5xl font-medium leading-none tracking-tight">{progress}</span>
                  <span className="pb-1 text-white/50">%</span>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 to-white transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <ul className="mt-7 space-y-5 border-t border-white/10 pt-6">
                  {PERKS.map(([t, d]) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-blue-200">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{t}</span>
                        <span className="text-sm text-white/50">{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 border-t border-white/10 pt-5 text-sm text-white/50">
                  Questions? Write to{" "}
                  <a href="mailto:contact@staropstech.com" className="text-white underline underline-offset-4">
                    contact@staropstech.com
                  </a>
                </p>
              </div>
            </aside>

            {/* ---------- form ---------- */}
            <form onSubmit={onSubmit} noValidate className="space-y-12">
              {/* 1. area */}
              <section>
                <SectionTitle n="1" title="What do you want to work on?" hint="Choose the service area that fits you best." />
                <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Service area" {...err("area")}>
                  {AREAS.map((a) => {
                    const on = form.area === a.id;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => set("area", a.id)}
                        className={`group relative rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-0.5 ${
                          on
                            ? "border-white bg-white text-black shadow-[0_10px_40px_-12px_rgba(120,150,255,0.6)]"
                            : "border-white/10 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.07]"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span className="text-[15px] font-medium">{a.title}</span>
                          <span
                            className={`grid h-5 w-5 place-items-center rounded-full border transition ${
                              on ? "border-black bg-black text-white" : "border-white/30 text-transparent"
                            }`}
                          >
                            <CheckIcon className="h-3 w-3" />
                          </span>
                        </span>
                        <span className={`mt-1 block text-sm ${on ? "text-black/60" : "text-white/50"}`}>{a.desc}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.area && <p role="alert" className="mt-2 text-xs text-red-300">{errors.area}</p>}

                <div className="mt-6">
                  <p className="mb-2 text-sm font-medium text-white/80">Job type</p>
                  <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                    {JOB_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set("jobType", t)}
                        aria-pressed={form.jobType === t}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                          form.jobType === t ? "bg-white text-black" : "text-white/60 hover:text-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-2 flex items-center justify-between text-sm font-medium text-white/80">
                    <span>Your skills</span>
                    <span className="text-xs font-normal text-white/35">Select all that apply</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.map((s) => {
                      const on = form.skills.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleSkill(s)}
                          aria-pressed={on}
                          className={`rounded-full border px-4 py-2 text-sm transition ${
                            on
                              ? "border-blue-300 bg-blue-400/20 text-white"
                              : "border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {on && <span className="mr-1.5">✓</span>}
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* 2. details */}
              <section>
                <SectionTitle n="2" title="About you" hint="So we know how to reach you." />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" error={errors.name}>
                    <input id="name" {...err("name")} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Doe" autoComplete="name" className={inputCls(errors.name)} />
                  </Field>
                  <Field label="Email" htmlFor="email" error={errors.email}>
                    <input id="email" type="email" {...err("email")} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" autoComplete="email" className={inputCls(errors.email)} />
                  </Field>
                  <Field label="Phone" htmlFor="phone" error={errors.phone}>
                    <input id="phone" type="tel" {...err("phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" autoComplete="tel" className={inputCls(errors.phone)} />
                  </Field>
                  <Field label="Current location" htmlFor="location" error={errors.location}>
                    <input id="location" {...err("location")} value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Kanpur, Uttar Pradesh" className={inputCls(errors.location)} />
                  </Field>
                  <Field label="Experience" htmlFor="experience" error={errors.experience}>
                    <select
                      id="experience"
                      {...err("experience")}
                      value={form.experience}
                      onChange={(e) => set("experience", e.target.value)}
                      className={`${inputCls(errors.experience)} appearance-none`}
                    >
                      <option value="" className="bg-[#0d0e14]">Select experience</option>
                      {EXPERIENCE.map((x) => (
                        <option key={x} value={x} className="bg-[#0d0e14]">{x}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Portfolio / LinkedIn / GitHub" htmlFor="link" optional error={errors.link}>
                    <input id="link" type="url" {...err("link")} value={form.link} onChange={(e) => set("link", e.target.value)} placeholder="https://" className={inputCls(errors.link)} />
                  </Field>
                </div>
              </section>

              {/* 3. resume */}
              <section>
                <SectionTitle n="3" title="Resume & message" hint="Show us what you have built." />
                <div {...err("resume")}>
                  <ResumeUpload file={resume} onChange={setResumeFile} error={errors.resume} />
                </div>
                <div className="mt-5">
                  <Field label="Why StarOps?" htmlFor="message" optional>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      placeholder="Tell us a bit about yourself, your best project or what you want to learn."
                      className={`${inputCls(false)} resize-y`}
                    />
                  </Field>
                </div>
              </section>

              {/* consent + submit */}
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-white/60" {...err("consent")}>
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-blue-400"
                  />
                  <span>I agree that StarOps Technologies may store and use my details to process this application.</span>
                </label>
                {errors.consent && <p role="alert" className="mt-1.5 text-xs text-red-300">{errors.consent}</p>}

                {status === "failed" && (
                  <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                    Something went wrong while sending. Please try again, or email us at contact@staropstech.com.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium text-black transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,255,255,0.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit application
                      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
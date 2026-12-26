"use client";

import { useState } from "react";

// Replace this single value with the deployed URL for the main DoseGuard app.
const APP_URL = "https://your-main-app-url.vercel.app";

type IconName =
  | "alarm"
  | "pill"
  | "family"
  | "photo"
  | "voice"
  | "shield"
  | "edit"
  | "report"
  | "check"
  | "arrow"
  | "clock"
  | "heart"
  | "doctor"
  | "spark";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const shared = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  const paths: Record<IconName, React.ReactNode> = {
    alarm: <><path d="M12 8v4l2.5 1.5"/><circle cx="12" cy="12" r="8.5"/><path d="m5 3-2 2m16-2 2 2M8 21h8"/></>,
    pill: <><path d="m4.2 14.8 6.6-6.6a5 5 0 0 1 7.1 7.1l-6.6 6.6a5 5 0 0 1-7.1-7.1Z"/><path d="m8.1 10.9 7.1 7.1"/></>,
    family: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.2a3 3 0 0 1 0 5.6m2 3.2a5 5 0 0 1 3 4.6V20"/></>,
    photo: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></>,
    voice: <><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v4m-4 0h8"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    edit: <><path d="m14 5 5 5M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="M13 20h7"/></>,
    report: <><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    heart: <><path d="M20.8 8.7c0 5.5-8.8 10.3-8.8 10.3S3.2 14.2 3.2 8.7A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/><path d="M7.5 11h2l1.2-2.2 2.1 4.4 1.1-2.2h2.6"/></>,
    doctor: <><path d="M8 3v4m8-4v4M5 8h14v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8Z"/><path d="M9 14h6m-3-3v6"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
  };

  return <svg {...shared}>{paths[name]}</svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className={`brand ${light ? "brand-light" : ""}`} aria-label="DoseGuard home">
      <span className="brand-mark">
        <svg viewBox="0 0 44 48" fill="none" aria-hidden="true">
          <path d="M22 3 39 9v13c0 11.2-7.4 18.5-17 23C12.4 40.5 5 33.2 5 22V9l17-6Z" fill="currentColor" />
          <g transform="rotate(-42 22 24)">
            <rect x="16" y="14" width="12" height="20" rx="6" fill="#fff" />
            <path d="M16 24h12" stroke="#7ab8a9" strokeWidth="1.7" />
          </g>
        </svg>
      </span>
      <span>Dose<span className="brand-guard">Guard</span></span>
    </a>
  );
}

const problems = [
  { icon: "alarm" as const, number: "01", title: "Alarm fatigue & dismissal", description: "A beep is easy to silence and forget. When every day sounds the same, important doses can disappear into the noise." },
  { icon: "pill" as const, number: "02", title: "Confusing chemical names", description: "Metformin may be on the label, but “the little white breakfast pill” is what many people actually remember." },
  { icon: "family" as const, number: "03", title: "Caregiver blind spots", description: "Loved ones want to help, but without a clear signal they can’t tell whether a dose was taken or simply missed." },
];

const features = [
  { icon: "photo" as const, title: "Tablet photo + nickname setup", description: "Shows the actual pill and familiar name users remember.", tone: "mint" },
  { icon: "voice" as const, title: "Spoken voice + message alerts", description: "Clear audio prompts alongside high-contrast visual cards.", tone: "sky" },
  { icon: "family" as const, title: "Automatic family escalation", description: "Alerts a caregiver only if a dose goes unconfirmed past the grace window.", tone: "peach" },
  { icon: "edit" as const, title: "Easy live updates", description: "Swap pill photos, edit names, or update family phone numbers in seconds without losing history.", tone: "lavender" },
  { icon: "shield" as const, title: "Double-dose safety guard", description: "Warns before logging a pill twice within a 2-hour window.", tone: "butter" },
  { icon: "report" as const, title: "1-page doctor summary PDF", description: "Exports clean adherence stats and missed-slot patterns for clinic visits.", tone: "mint" },
];

const audiences = [
  { icon: "heart" as const, label: "For patients", title: "A little more confidence, every day.", description: "Know which medicine to take, when to take it, and feel good about keeping up with your routine." },
  { icon: "family" as const, label: "For caregivers", title: "Support without hovering.", description: "Stay in the loop with thoughtful notifications only when a dose needs a second look." },
  { icon: "doctor" as const, label: "For doctors", title: "A clearer picture between visits.", description: "Bring a simple adherence summary to appointments and make check-ins more useful." },
];

export default function Home() {
  const [doseState, setDoseState] = useState<"pending" | "taken" | "snoozed">("pending");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="top">
      <header className="site-header">
        <div className="nav-shell">
          <Logo />
          <button className="mobile-menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            <a href="#problem" onClick={() => setMenuOpen(false)}>Problem</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#doctors" onClick={() => setMenuOpen(false)}>For doctors</a>
            <a className="button button-small button-teal nav-cta" href={APP_URL} target="_blank" rel="noreferrer">Launch App <Icon name="arrow" /></a>
          </nav>
        </div>
      </header>

      <section className="hero section-wrap">
        <div className="hero-copy reveal-up">
          <div className="eyebrow"><span className="eyebrow-dot" /> A gentler way to stay on track</div>
          <h1>Never let a missed diabetes dose go <span>unnoticed.</span></h1>
          <p className="hero-subtitle">Visual tablet photos, familiar nicknames, spoken voice reminders, and automatic family escalation—built for real-world peace of mind.</p>
          <div className="hero-actions">
            <a href={APP_URL} target="_blank" rel="noreferrer" className="button button-amber">Try Live App <Icon name="arrow" /></a>
            <a href="#how-it-works" className="button button-quiet"><span className="play-icon">▶</span> See how it works</a>
          </div>
          <div className="hero-trust"><span className="avatar-stack"><i>J</i><i>M</i><i>A</i></span><span>Made for everyday routines<br /><strong>and the people who care.</strong></span></div>
        </div>

        <div className="hero-visual reveal-up" aria-label="DoseGuard reminder preview">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="floating-note note-top"><span className="note-icon"><Icon name="voice" /></span><span><strong>Voice reminder</strong><small>Spoken, clear, familiar</small></span><span className="note-wave"><i /><i /><i /><i /><i /></span></div>
          <div className="dose-card">
            <div className="dose-card-top"><div className="dose-brand-mini"><span className="mini-shield">✓</span> DOSEGUARD</div><span className={`dose-status ${doseState}`}>{doseState === "taken" ? "Confirmed" : doseState === "snoozed" ? "Snoozed" : "UP NEXT"}</span></div>
            <div className="dose-photo-area"><div className="photo-sun" /><div className="pill-photo"><span /></div><div className="photo-caption"><span className="photo-check"><Icon name="check" /></span> Your morning tablet</div></div>
            <div className="dose-details"><div className="dose-time"><Icon name="clock" /><span>{doseState === "snoozed" ? "Snoozed for 10 minutes" : doseState === "taken" ? "Taken just now" : "Time for your dose"}</span></div><h3>Morning White<br />Sugar Pill</h3><p>Metformin 500mg <span>·</span> After Breakfast</p></div>
            <div className="countdown-row"><span>{doseState === "taken" ? "Nice work!" : "Reminder window"}</span><strong>{doseState === "taken" ? "✓" : doseState === "snoozed" ? "09:58" : "14:32"}</strong></div>
            <div className="dose-actions"><button className="taken-button" onClick={() => setDoseState("taken")}><Icon name="check" /> Taken</button><button className="snooze-button" onClick={() => { setDoseState("snoozed"); window.setTimeout(() => setDoseState((state) => state === "snoozed" ? "pending" : state), 10000); }}><Icon name="clock" /> Snooze</button></div>
            <div className="dose-secure"><Icon name="shield" /> Your care circle is here if you need it</div>
          </div>
          <div className="floating-note note-bottom"><div className="care-avatars"><i>J</i><i>M</i></div><span><strong>Your family, in the loop</strong><small>Only when a dose needs attention</small></span><span className="online-dot" /></div>
        </div>
      </section>

      <div className="trust-strip"><span>CARE THAT FITS REAL LIFE</span><i /><span>VISUAL FIRST</span><i /><span>FAMILY CONNECTED</span><i /><span>BUILT WITH CARE</span></div>

      <section className="problem-section section-pad" id="problem">
        <div className="section-heading centered reveal-up"><span className="eyebrow">THE REAL CHALLENGE</span><h2>Standard alarms weren’t<br className="desktop-break" /> built for real life.</h2><p>Diabetes care is personal. A generic reminder can’t bridge the gap between a prescription and a person’s daily routine.</p></div>
        <div className="problem-grid">
          {problems.map((item, index) => <article className="problem-card reveal-up" key={item.title} style={{ animationDelay: `${index * 100}ms` }}><div className="card-kicker"><span>0{index + 1} / 03</span><span className="problem-icon"><Icon name={item.icon} /></span></div><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </section>

      <section className="features-section section-pad" id="features">
        <div className="section-heading reveal-up"><span className="eyebrow">SMALL DETAILS. BIG DIFFERENCE.</span><h2>Care that speaks<br />your language.</h2><p>Less guesswork for patients. More meaningful support for the people around them.</p></div>
        <div className="feature-grid">
          {features.map((feature, index) => <article className="feature-card reveal-up" key={feature.title} style={{ animationDelay: `${index * 75}ms` }}><div className={`feature-icon ${feature.tone}`}><Icon name={feature.icon} /></div><span className="feature-index">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.description}</p></article>)}
        </div>
      </section>

      <section className="steps-section section-pad" id="how-it-works">
        <div className="section-heading centered reveal-up"><span className="eyebrow">SIMPLE FROM THE START</span><h2>Four steps to a steadier routine.</h2><p>Set up once, then let DoseGuard take care of the little reminders.</p></div>
        <div className="steps-track">
          {[
            { icon: "photo" as const, title: "Add pill photo & nickname", detail: "Make each medication easy to recognize." },
            { icon: "voice" as const, title: "Get a voice + visual reminder", detail: "A familiar prompt, right when it’s needed." },
            { icon: "check" as const, title: "Confirm or snooze", detail: "One tap keeps the routine moving." },
            { icon: "report" as const, title: "Escalate & share a summary", detail: "Family can step in; doctors get a clear 1-page report." },
          ].map((step, index) => <article className="step-card reveal-up" key={step.title} style={{ animationDelay: `${index * 100}ms` }}><div className="step-icon-wrap"><span className="step-number">0{index + 1}</span><div className="step-icon"><Icon name={step.icon} /></div></div><h3>{step.title}</h3><p>{step.detail}</p></article>)}
        </div>
      </section>

      <section className="audience-section section-pad" id="doctors">
        <div className="audience-intro reveal-up"><span className="eyebrow">A SHARED CARE CIRCLE</span><h2>Better supported,<br />together.</h2><p>Medication routines touch more than one life. DoseGuard brings the right people a little closer, without adding noise.</p><a className="text-link" href={APP_URL} target="_blank" rel="noreferrer">See DoseGuard in action <Icon name="arrow" /></a></div>
        <div className="audience-grid">
          {audiences.map((audience, index) => <article className={`audience-card audience-${index + 1} reveal-up`} key={audience.label}><div className="audience-icon"><Icon name={audience.icon} /></div><span className="audience-label">{audience.label}</span><h3>{audience.title}</h3><p>{audience.description}</p></article>)}
        </div>
      </section>

      <section className="cta-wrap"><div className="cta-banner reveal-up"><div className="cta-decoration cta-decoration-one" /><div className="cta-decoration cta-decoration-two" /><div className="cta-content"><span className="eyebrow eyebrow-light"><Icon name="spark" /> A calmer kind of care</span><h2>Built for daily<br />peace of mind.</h2><p>One familiar reminder can make all the difference.</p><a href={APP_URL} target="_blank" rel="noreferrer" className="button button-white">Launch DoseGuard <Icon name="arrow" /></a></div><div className="cta-side-note"><span className="cta-check"><Icon name="check" /></span><p>More confidence<br />in every routine.</p></div></div></section>

      <footer className="site-footer"><div className="footer-main"><Logo light /><p>Thoughtful medication reminders<br />for people and the ones who care.</p><a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="DoseGuard on GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.56.1.76-.24.76-.54v-2.1c-3.08.67-3.73-1.3-3.73-1.3-.51-1.28-1.24-1.62-1.24-1.62-1-.68.08-.67.08-.67 1.12.08 1.71 1.16 1.71 1.16 1 .1.75 2.5 3.28 1.76.1-.71.39-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.98 0 4.26-2.6 5.2-5.07 5.48.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg><span>GitHub</span><Icon name="arrow" /></a></div><div className="footer-bottom"><span>© 2026 DoseGuard <span className="footer-dot">·</span> AI Launchpad Hackathon 2026</span><p>DoseGuard is a medication reminder and tracking tool, not medical advice. Always consult your doctor before changing any medication.</p></div></footer>
    </main>
  );
}
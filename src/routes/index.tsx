import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  Clock,
  ClipboardCheck,
  FileSearch,
  Receipt,
  PauseCircle,
  FileX2,
  ShieldAlert,
  BadgeCheck,
  MessageSquare,
  Mail,
} from "lucide-react";
import logo from "@/assets/taylor-logo-gold.png";
import courthouse from "@/assets/courthouse.jpg";

const TEL = "tel:+12137007146";
const SMS = "sms:+12137007146";
const EMAIL_ADDRESS = "Samuel@SamuelTaylorLawOffices.com";
const MAILTO = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Free Consultation Request")}`;
const PHONE = "(213) 700-7146";
const BAR_LINE = "California-licensed attorney, State Bar No. 363106";
const TITLE = "Medicare & Medi-Cal Audit Defense | Samuel J. Taylor Law Offices";
const DESC =
  "Medicare and Medi-Cal audit defense and full-service credentialing for dentists and doctors. Free consultation. Call or text Samuel J. Taylor directly at (213) 700-7146.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ColumnMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true" fill="currentColor">
      <rect x="2" y="2" width="44" height="4" rx="0.5" />
      <rect x="6" y="8" width="36" height="3" rx="0.5" />
      <rect x="9" y="12.5" width="30" height="2.5" rx="0.5" />
      {[11, 17, 23, 29, 35].map((x) => (
        <rect key={x} x={x} y="17" width="2.6" height="25" />
      ))}
      <rect x="8" y="44" width="32" height="2.5" rx="0.5" />
      <rect x="5" y="48" width="38" height="2.5" rx="0.5" />
      <rect x="1" y="52" width="46" height="3" rx="0.5" />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="The Law Offices of Samuel J. Taylor, home">
      <ColumnMark className="h-11 w-9 text-primary sm:h-12 sm:w-10" />
      <div className="leading-tight">
        <div className="text-[10px] uppercase tracking-[0.28em] text-on-dark-muted sm:text-[11px]">
          The Law Offices of
        </div>
        <div className="font-serif text-xl font-semibold text-primary-glow sm:text-2xl">Samuel J. Taylor</div>
        <div className="hidden text-[10px] uppercase tracking-[0.24em] text-on-dark-muted sm:block">
          Advocacy You Can Trust
        </div>
      </div>
    </a>
  );
}

function CallButton({ label = "Call Sam Directly", big = false }: { label?: string; big?: boolean }) {
  return (
    <a
      href={TEL}
      className={`group inline-flex items-center gap-4 rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-card)] transition-all hover:bg-primary-glow hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${big ? "px-8 py-4" : "px-6 py-3"}`}
    >
      <Phone className={big ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">{label}</span>
        <span className={`font-serif font-bold ${big ? "text-3xl" : "text-xl"}`}>{PHONE}</span>
      </span>
    </a>
  );
}

function TextEmailButtons({ dark = true }: { dark?: boolean }) {
  const cls = dark
    ? "border-primary/70 text-primary-glow hover:bg-primary hover:text-primary-foreground"
    : "border-espresso-2/60 text-espresso-2 hover:bg-espresso hover:text-on-dark";
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={SMS}
        className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors ${cls}`}
        aria-label={`Text Sam at ${PHONE}`}
      >
        <MessageSquare className="h-5 w-5" aria-hidden="true" /> Text Sam
      </a>
      <a
        href={MAILTO}
        className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors ${cls}`}
        aria-label={`Email Sam at ${EMAIL_ADDRESS}`}
      >
        <Mail className="h-5 w-5" aria-hidden="true" /> Email Sam
      </a>
    </div>
  );
}

function MobileContactBar() {
  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]";
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-primary/60 bg-espresso md:hidden"
      aria-label="Contact Sam"
    >
      <a href={TEL} className={`${item} bg-primary text-primary-foreground`}>
        <Phone className="h-5 w-5" aria-hidden="true" /> Call
      </a>
      <a href={SMS} className={`${item} text-primary-glow`}>
        <MessageSquare className="h-5 w-5" aria-hidden="true" /> Text
      </a>
      <a href={MAILTO} className={`${item} text-primary-glow`}>
        <Mail className="h-5 w-5" aria-hidden="true" /> Email
      </a>
    </nav>
  );
}

const services = [
  { icon: FileSearch, title: "Medicare Audits", text: "RAC, TPE, and other audits" },
  { icon: ClipboardCheck, title: "Medi-Cal & Dental Plan Audits", text: "Including managed care audits" },
  { icon: Receipt, title: "Overpayment Demands", text: "Repayment and recoupment matters" },
  { icon: PauseCircle, title: "Payment Suspensions", text: "Payment suspension matters" },
  { icon: FileX2, title: "Enrollment Revocations", text: "Revocation and preclusion matters" },
  { icon: ShieldAlert, title: "Fraud Investigations", text: "OIG and other enforcement actions" },
  { icon: BadgeCheck, title: "Full-Service Credentialing", text: "Medicare, Medi-Cal, and payer enrollment" },
];

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${dark ? "text-primary" : "text-espresso-2"}`}>
      <span className="h-px w-10 bg-primary" aria-hidden="true" />
      {children}
    </p>
  );
}

function Index() {
  return (
    <div id="top" className="bg-background pb-16 text-foreground md:pb-0">
      <header className="sticky top-0 z-50 border-b border-primary/60 bg-espresso">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Logo />
          <a href={TEL} className="hidden text-right transition-colors md:block group">
            <span className="block text-[11px] uppercase tracking-[0.24em] text-on-dark-muted">Free Consultation · Call Sam</span>
            <span className="font-serif text-2xl font-bold text-primary-glow group-hover:text-primary">{PHONE}</span>
          </a>
          <a
            href={TEL}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground md:hidden"
            aria-label={`Call Sam directly at ${PHONE}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> Call Sam
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-espresso">
          <img
            src={courthouse}
            alt=""
            width={1280}
            height={1440}
            fetchPriority="high"
            className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-30 lg:w-[55%] lg:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/20" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-32">
            <div className="max-w-2xl">
              <Eyebrow dark>California Healthcare Law</Eyebrow>
              <h1 className="font-serif text-4xl font-semibold leading-[1.05] text-on-dark sm:text-6xl lg:text-7xl">
                Medicare, Medicaid & Medi-Cal Audit Defense for Dentists and Doctors
              </h1>
              <p className="mt-8 text-lg text-on-dark-muted sm:text-xl">
                Got an audit, overpayment demand, payment suspension, or revocation letter?
              </p>
              <p className="mt-3 font-serif text-2xl font-semibold italic text-primary-glow sm:text-3xl">
                Don't respond until you talk to us.
              </p>
              <p className="mt-6 inline-block rounded-sm border border-primary/60 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-glow">
                Free Consultation · Often Same Day
              </p>
              <div className="mt-8">
                <CallButton label="Call Now for a Free Consultation" big />
              </div>
              <div className="mt-5">
                <TextEmailButtons />
              </div>
              <div className="mt-10 flex max-w-md items-start gap-4 border-l-2 border-primary pl-5">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-on-dark-muted sm:text-base">
                  Deadlines start the day the letter is dated.
                  <br />
                  Get legal advice before you respond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 sm:py-28" aria-labelledby="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                What Sam Handles
              </p>
              <h2 id="services" className="font-sans text-4xl font-bold tracking-tight sm:text-5xl">
                How We Help Medical and Dental Practices
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                We represent dental practices, medical groups, and behavioral health providers in Medicare and
                Medi-Cal matters, including:
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-base font-semibold">
                <a href="/dental-audit-defense" className="text-espresso-2 underline underline-offset-4 hover:text-primary">
                  Medi-Cal dental audits for dentists →
                </a>
                <a href="/medicare-audit-defense" className="text-espresso-2 underline underline-offset-4 hover:text-primary">
                  Medicare audits for physicians →
                </a>
              </div>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex flex-col items-center bg-secondary px-6 py-10 text-center transition-colors hover:bg-cream"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso-2/40 text-espresso-2">
                    <Icon className="h-7 w-7" strokeWidth={1.3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-sans text-2xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-6 bg-secondary px-8 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
                  Full-Service Credentialing — $5,000
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Applications, revalidations, and follow-up handled from start to finish.
                </p>
              </div>
              <a
                href={TEL}
                className="inline-flex shrink-0 items-center justify-center rounded-sm bg-espresso px-7 py-4 font-sans text-base font-bold text-on-dark transition-colors hover:bg-espresso-2"
              >
                Call Now for a Free Consultation
              </a>
            </div>
          </div>
        </section>

        {/* Consultation */}
        <section className="border-y border-border bg-cream py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-8 md:grid-cols-[8rem_1fr] md:gap-12">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-espresso-2/80 text-espresso-2 md:h-32 md:w-32">
              <Clock className="h-9 w-9" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Free Consultation – Call Now
              </h2>
              <p className="mt-2 font-sans text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Often Available the Same Day
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Speak with Sam directly about your audit, overpayment demand, payment suspension, revocation, or credentialing
                matter. Call, text, or email — there is no charge for the consultation.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <CallButton label="Call Now – Free Consultation" />
                <TextEmailButtons dark={false} />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-20 sm:py-28" aria-labelledby="about">
          <div className="mx-auto max-w-4xl px-4 sm:px-8">
            <div>
              <Eyebrow>About Samuel J. Taylor</Eyebrow>
              <h2 id="about" className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Focused legal support for healthcare practices.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p className="font-semibold text-foreground">{BAR_LINE}.</p>
                <p>
                  Samuel J. Taylor is an attorney who represents medical and dental practices in Medicare and Medi-Cal
                  audits, overpayment demands, payment suspensions, enrollment revocations, fraud investigations, and
                  credentialing matters.
                </p>
                <p>
                  He works with pediatric dentists, general dentists, group practices and DSOs with Medi-Cal patients,
                  as well as physician practices and medical groups, including primary care, internal medicine,
                  pediatrics, OB/GYN, cardiology, multi-specialty groups, urgent care, and community clinics.
                </p>
                <p className="border-l-2 border-primary pl-4 text-foreground">
                  Arizona matters are handled alongside Arizona local counsel.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-espresso py-14 text-center sm:py-20">
          <ColumnMark className="mx-auto mb-5 h-12 w-11 text-primary" />
          <h2 className="font-serif text-3xl font-semibold text-on-dark sm:text-5xl">Free Consultation – Call Sam Directly</h2>
          <a
            href={TEL}
            className="mt-4 inline-block font-serif text-4xl font-bold text-primary-glow transition-colors hover:text-primary sm:text-6xl"
          >
            {PHONE}
          </a>
          <div className="mt-6 flex justify-center">
            <TextEmailButtons />
          </div>
          <p className="mt-6">
            <a href={MAILTO} className="text-on-dark-muted underline-offset-4 hover:text-primary-glow hover:underline">
              {EMAIL_ADDRESS}
            </a>
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-on-dark-muted">
            Attorney Advertising · {BAR_LINE}
          </p>
        </section>
      </main>

      <footer className="border-t border-primary/60 bg-espresso">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <img
              src={logo}
              alt="The Law Offices of Samuel J. Taylor — Advocacy You Can Trust"
              width={1920}
              height={640}
              loading="lazy"
              className="h-auto w-72 sm:w-96"
            />
            <div className="flex flex-col items-start gap-1 md:items-end">
              <a href={TEL} className="font-serif text-2xl font-bold text-primary-glow hover:text-primary">
                {PHONE}
              </a>
              <a href={MAILTO} className="text-on-dark-muted hover:text-primary-glow">
                {EMAIL_ADDRESS}
              </a>
            </div>
          </div>
          <div className="mt-10 border-t border-on-dark/10 pt-8 text-sm text-on-dark-muted">
            <p className="font-semibold uppercase tracking-[0.2em] text-on-dark">Attorney Advertising</p>
            <p className="mt-2">{BAR_LINE}.</p>
            <p className="mt-3 max-w-3xl leading-relaxed">
              This website is for informational purposes only and does not constitute legal advice. An
              attorney-client relationship is not formed by viewing this site or calling our office.
            </p>
            <p className="mt-6">© {new Date().getFullYear()} The Law Offices of Samuel J. Taylor. Advocacy You Can Trust.</p>
          </div>
        </div>
      </footer>

      <MobileContactBar />
    </div>
  );
}

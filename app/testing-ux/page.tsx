import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Bug, MousePointerClick, ShieldCheck, Workflow, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "QA, UX & Product Testing | Operant Labs",
  description:
    "Independent manual QA, website usability testing and UX research for SaaS, fintech, e-commerce and AI product teams.",
};

const services = [
  {
    icon: MousePointerClick,
    title: "Website usability testing",
    price: "From $299",
    description: "Review critical user journeys, navigation, forms, onboarding and responsive behavior. Receive prioritized usability findings and practical recommendations.",
  },
  {
    icon: Bug,
    title: "Manual functional QA",
    price: "From $799",
    description: "Execute an agreed test scope across selected browsers and devices. Receive reproducible defects with steps, expected and actual results, severity and evidence.",
  },
  {
    icon: ClipboardCheck,
    title: "UX + QA validation",
    price: "From $1,499",
    description: "Combine usability review with functional checks across up to ten agreed journeys, followed by a structured findings readout.",
  },
  {
    icon: Workflow,
    title: "Monthly QA partnership",
    price: "From $2,500 / month",
    description: "Ongoing release validation, agreed regression cycles, defect triage and monthly quality reporting for teams shipping regularly.",
  },
];

const steps = [
  ["01", "Scope", "Agree product, environment, user journeys, browsers, devices, access and acceptance criteria."],
  ["02", "Test", "Run documented manual checks and usability reviews against the approved scope."],
  ["03", "Validate", "Review reproducibility, severity and evidence before findings are shared."],
  ["04", "Improve", "Deliver a prioritized report and, where agreed, retest fixes or establish a recurring QA cycle."],
];

export default function TestingUxPage() {
  return (
    <main className="flex-grow pt-28 pb-20">
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.24em] text-electric-cyan mb-6">Operant Labs / Product Quality</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
            Ship with confidence.
            <span className="block text-on-surface-variant font-light">Find friction before your users do.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-3xl">
            Independent manual QA, website usability testing and UX research for SaaS, fintech, e-commerce and AI product teams. Get clear findings, reproducible defects and practical next steps—not vague pass/fail feedback.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link href="/contact-us" className="btn-solid rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2">
              Discuss a testing pilot <ArrowRight size={16} />
            </Link>
            <a href="#services" className="btn-outline rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center">
              Explore services
            </a>
          </div>
          <p className="mt-5 text-xs text-on-surface-variant">Every engagement starts with a defined scope, authorized test environment and agreed deliverables.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-24">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            ["Functional QA", "Reproducible defects and clear test evidence"],
            ["Usability review", "Friction points across important user journeys"],
            ["Release confidence", "Structured regression and retest support"],
          ].map(([title, body]) => (
            <div key={title} className="glass-card p-7">
              <CheckCircle2 className="text-electric-cyan mb-5" size={22} />
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-6 lg:px-8 mt-28">
        <div className="section-number-left">01 / Services</div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl">Focused testing, built around your product.</h2>
          <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">Indicative starting prices. Final pricing depends on scope, access, environments, devices, participant recruitment and turnaround.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="glass-card p-7 md:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl border border-border-strong flex items-center justify-center">
                    <Icon size={20} className="text-electric-cyan" />
                  </div>
                  <span className="text-sm font-medium text-electric-cyan whitespace-nowrap">{service.price}</span>
                </div>
                <h3 className="text-2xl font-semibold mt-7">{service.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-3">{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-28">
        <div className="section-number-left">02 / Delivery method</div>
        <h2 className="text-3xl md:text-5xl font-semibold max-w-3xl mb-10">A transparent process from scope to retest.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(([number, title, body]) => (
            <div key={number} className="glass-card p-6">
              <span className="text-xs tracking-widest text-electric-cyan">{number}</span>
              <h3 className="text-xl font-semibold mt-5">{title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mt-3">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-28">
        <div className="glass-panel rounded-3xl p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <div className="section-number-left">03 / Governance</div>
            <h2 className="text-3xl md:text-4xl font-semibold">Evidence-led. Authorized. Confidential.</h2>
            <p className="mt-4 text-sm text-on-surface-variant max-w-3xl leading-relaxed">
              We test only within the written scope and authorized environment. Reports distinguish observed facts from interpretation, redact sensitive data and document reproducible steps. Penetration testing, load testing and regulated compliance certification are not included unless separately scoped with qualified specialists.
            </p>
          </div>
          <ShieldCheck size={54} strokeWidth={1.2} className="text-electric-cyan" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-28">
        <div className="rounded-[2rem] border border-border-strong bg-surface-dim/40 p-8 md:p-14 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-electric-cyan">Start with a focused pilot</p>
          <h2 className="text-3xl md:text-5xl font-semibold mt-5 max-w-3xl mx-auto">Know what works. See what breaks. Improve what matters.</h2>
          <p className="text-on-surface-variant mt-5 max-w-2xl mx-auto leading-relaxed">Tell us about your product, target users and release timeline. We will confirm whether the testing scope is a fit before proposing an engagement.</p>
          <Link href="/contact-us" className="btn-solid rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-2 mt-9">
            Request a testing pilot <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

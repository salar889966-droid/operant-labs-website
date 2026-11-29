import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Cpu, Globe2, Mail, Network, Workflow, Layers3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Najeeb Ullah Khan Salar | AI & Digital Transformation",
  description: "Professional portfolio of Najeeb Ullah Khan Salar — Managing Director, AI automation and digital transformation consultant.",
};

const expertise = [
  { icon: Cpu, title: "AI strategy & agentic systems", text: "AI opportunity assessment, agent workflows and practical adoption roadmaps." },
  { icon: Workflow, title: "Workflow automation", text: "n8n orchestration, process automation and connected business operations." },
  { icon: Network, title: "API & systems integration", text: "Connecting business applications, data flows and operational systems." },
  { icon: Layers3, title: "SaaS & solution architecture", text: "Product architecture, MVP planning and scalable technical foundations." },
  { icon: BriefcaseBusiness, title: "Business strategy & operations", text: "Operating models, service delivery, commercial planning and execution." },
  { icon: Globe2, title: "International business", text: "Cross-border business services, client relationships and partner coordination." },
];

const projects = [
  { name: "Longenix", type: "Technical architecture & phased delivery strategy", status: "Architecture engagement", text: "Clinical intelligence and CDSS platform planning, with a phased path for biomarker analysis, practitioner workflows, AI agents and scalable infrastructure.", tags: ["Clinical intelligence", "CDSS", "AWS", "n8n", "Temporal", "Kafka"] },
  { name: "Healthcare Documentation QA", type: "Demonstration concept", status: "Concept / portfolio demonstration", text: "A proposed AI-assisted nursing-note review workflow with configurable QA rules, structured findings, reviewer dashboards and human approval.", tags: ["Healthcare AI", "LLMs", "QA workflows", "SaaS"] },
  { name: "FreightOps AI", type: "Product concept", status: "Concept / product exploration", text: "A logistics automation concept focused on shipment workflows, document handling, operational updates and customer communication.", tags: ["Logistics", "AI agents", "Automation"] },
  { name: "AI Lead Generation", type: "Workflow concept", status: "Demonstration concept", text: "A proposed workflow for prospect intake, qualification, enrichment, personalized outreach and CRM synchronization.", tags: ["Lead generation", "n8n", "CRM", "API integration"] },
];

export default function NajeebPortfolio() {
  return (
    <main className="min-h-screen bg-[#070b12] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_10%,rgba(22,119,255,.22),transparent_42%),radial-gradient(ellipse_at_10%_90%,rgba(0,219,190,.12),transparent_38%)]" />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
          <div className="mb-10 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[.24em] text-cyan-300"><span className="h-px w-8 bg-cyan-300" /> Personal portfolio / 2026</div>
          <p className="mb-4 text-sm font-medium text-slate-400">Managing Director · AI & Digital Transformation</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-.055em] md:text-7xl">Najeeb Ullah<br className="hidden md:block" /> Khan Salar<span className="text-cyan-300">.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">I help organizations turn complex business challenges into practical systems through AI automation, intelligent workflows, technology integration and operational strategy.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="mailto:ceo@operantlabs.io" className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white">Discuss a project <ArrowUpRight size={16}/></a>
            <a href="https://www.linkedin.com/in/najeeb-ullah-khan-salar-2904b22b8/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-cyan-300">LinkedIn <ArrowUpRight size={16}/></a>
          </div>
          <div className="mt-16 grid gap-4 border-t border-white/10 pt-7 text-sm text-slate-400 sm:grid-cols-3">
            <div><span className="block text-white">Managing Director</span>Elite Filing Private Limited</div>
            <div><span className="block text-white">Managing Director</span>Operant Labs International Limited</div>
            <div><span className="block text-white">Based in</span>Islamabad, Pakistan · Working internationally</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="section-number-left">01 / About</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Strategy first.<br/>Technology with purpose.</h2></div>
          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>I work across business leadership, operations and technology-enabled transformation. My approach starts with understanding how an organization works, identifying friction and selecting technology that supports a real business objective.</p>
            <p>As Managing Director of Elite Filing Private Limited, I lead international business services, client relationships and operational development. At Operant Labs International Limited, I focus on AI automation, intelligent systems, workflow integration and digital transformation initiatives.</p>
            <p>I value clear scope, practical architecture, transparent communication and solutions that can evolve as a business grows.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[.025]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <p className="section-number-left">02 / Expertise</p><h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">Where I create value</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {expertise.map(({icon: Icon,title,text}) => <article key={title} className="rounded-2xl border border-white/10 bg-[#0c1320] p-6"><Icon className="mb-6 text-cyan-300" size={23}/><h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="text-sm leading-6 text-slate-400">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <p className="section-number-left">03 / Selected work</p><h2 className="mb-3 text-3xl font-semibold tracking-tight md:text-4xl">Projects & solution work</h2><p className="mb-10 max-w-2xl text-slate-400">A selection of architecture, strategy and demonstration work. Each item is labelled by its actual status; concepts are not presented as deployed client products.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p,i)=><article key={p.name} className="rounded-2xl border border-white/10 bg-white/[.03] p-7 transition hover:border-cyan-300/40"><div className="mb-7 flex items-center justify-between"><span className="text-xs tracking-[.2em] text-cyan-300">0{i+1}</span><span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-slate-400">{p.status}</span></div><p className="mb-2 text-xs uppercase tracking-[.15em] text-slate-500">{p.type}</p><h3 className="mb-3 text-2xl font-semibold">{p.name}</h3><p className="mb-6 text-sm leading-7 text-slate-400">{p.text}</p><div className="flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-slate-300">{t}</span>)}</div></article>)}
        </div>
        <div className="mt-10 rounded-2xl border border-cyan-300/20 bg-cyan-300/[.06] p-7 md:flex md:items-center md:justify-between"><div><p className="text-xs uppercase tracking-[.2em] text-cyan-300">Company portfolio</p><h3 className="mt-2 text-2xl font-semibold">Explore Operant Labs</h3><p className="mt-2 text-sm text-slate-400">Services, capabilities and selected project showcases.</p></div><Link href="/portfolio/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white md:mt-0">View company portfolio <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="border-t border-white/10 bg-[#0a111c]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:flex md:items-center md:justify-between">
          <div><p className="text-xs uppercase tracking-[.2em] text-cyan-300">Let’s connect</p><h2 className="mt-3 text-3xl font-semibold">Have a challenge worth solving?</h2><p className="mt-3 text-slate-400">For consulting, partnerships and project enquiries.</p></div>
          <div className="mt-8 flex flex-col gap-3 md:mt-0"><a className="inline-flex items-center gap-2 text-white hover:text-cyan-300" href="mailto:ceo@operantlabs.io"><Mail size={17}/> ceo@operantlabs.io</a><a className="inline-flex items-center gap-2 text-white hover:text-cyan-300" href="https://operantlabs.io" target="_blank" rel="noreferrer">operantlabs.io <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} Najeeb Ullah Khan Salar. Professional portfolio.</div>
      </section>
    </main>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  FileUp,
  GitFork,
  LayoutDashboard,
  LockKeyhole,
  Play,
  Rows3,
  TimerReset
} from "lucide-react";
import {
  agents,
  modes,
  navItems,
  sourceTypes,
  systemSignals,
  timeModes,
  workflowStates
} from "@/lib/home-data";

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.32, ease: [0, 0, 0.2, 1] as const }
};

export function HomePage() {
  return (
    <main className="min-h-screen bg-linen text-carbon">
      <Header />
      <Hero />
      <IntakeStrip />
      <Architecture />
      <WorkflowDemo />
      <Modes />
      <Governance />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-carbon/10 bg-linen/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
        <a className="font-structural text-[17px] font-semibold tracking-normal" href="#">
          ArcMatrix
        </a>
        <nav className="hidden items-center gap-8 font-structural text-[13px] font-medium text-carbon/70 md:flex">
          {navItems.map((item) => (
            <a className="transition hover:text-cherry" href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
        <a
          className="inline-flex h-10 items-center gap-2 rounded-[14px] bg-cherry px-4 font-structural text-[13px] font-semibold text-linen transition hover:bg-amaranth"
          href="#workflow-demo"
        >
          <Play size={16} strokeWidth={1.5} />
          Launch Demo
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="mx-auto max-w-[1440px] px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24">
      <div className="editorial-grid items-end">
        <motion.div className="col-span-4 md:col-span-7" {...reveal}>
          <p className="mb-5 font-structural text-[13px] font-semibold uppercase text-cherry">
            The Academic Architect
          </p>
          <h1 className="max-w-[900px] font-serif text-[56px] font-semibold leading-[0.92] md:text-[92px]">
            Orchestrating Academic Intelligence.
          </h1>
        </motion.div>
        <motion.div className="col-span-4 md:col-span-5" {...reveal} transition={{ duration: 0.36, delay: 0.08, ease: [0, 0, 0.2, 1] }}>
          <div className="border-l border-carbon/12 pl-6">
            <p className="max-w-[520px] text-[17px] leading-8 text-carbon/76">
              ArcMatrix turns chaotic exam preparation into a governed multi-agent workflow:
              sourced, routed, explained, reconciled, and formatted for academic execution.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 rounded-[14px] bg-cherry px-6 py-4 font-structural text-[14px] font-semibold text-linen transition hover:bg-amaranth" href="#architecture">
                View Architecture
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              <a className="inline-flex items-center gap-2 rounded-[14px] border border-carbon/15 px-6 py-4 font-structural text-[14px] font-semibold transition hover:border-cherry hover:text-cherry" href="#workflow-demo">
                Inspect Workflow
                <Rows3 size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div className="editorial-grid mt-16 md:mt-24" {...reveal}>
        <div className="paper-card col-span-4 p-5 md:col-span-3">
          <ConsoleMetric label="Orchestrator" value="BOB" subtext="Sequencing active" />
        </div>
        <div className="paper-card col-span-4 p-5 md:col-span-3">
          <ConsoleMetric label="Workflow State" value="Classification" subtext="4 sources indexed" />
        </div>
        <div className="paper-card col-span-4 p-5 md:col-span-3">
          <ConsoleMetric label="Confidence" value="84%" subtext="Reconciliation pass" />
        </div>
        <div className="paper-card col-span-4 p-5 md:col-span-3">
          <ConsoleMetric label="Mode" value="Written" subtext="10-mark emphasis" />
        </div>
      </motion.div>
    </section>
  );
}

function ConsoleMetric({ label, value, subtext }: { label: string; value: string; subtext: string }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-carbon/10 pb-4">
        <span className="font-structural text-[13px] font-semibold text-carbon/58">{label}</span>
        <CircleDot className="text-cherry" size={18} strokeWidth={1.5} />
      </div>
      <p className="mt-5 font-serif text-[42px] font-semibold leading-none text-carbon">{value}</p>
      <p className="mt-3 text-[13px] text-carbon/60">{subtext}</p>
    </div>
  );
}

function IntakeStrip() {
  return (
    <section className="border-y border-carbon/10 bg-parchment/55">
      <div className="mx-auto max-w-[1440px] px-6 py-8 md:px-12">
        <div className="grid gap-4 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <p className="font-structural text-[13px] font-semibold uppercase text-cherry">Academic source intake</p>
            <p className="mt-2 text-[15px] text-carbon/68">BOB routes source evidence before any prediction is generated.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {sourceTypes.map(({ label, icon: Icon }) => (
              <div className="flex items-center gap-3 rounded-[14px] border border-carbon/10 bg-linen px-4 py-3" key={label}>
                <Icon size={18} strokeWidth={1.5} className="text-cherry" />
                <span className="font-structural text-[13px] font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
      <motion.div className="editorial-grid" {...reveal}>
        <div className="col-span-4 md:col-span-5">
          <SectionKicker value="Architecture" />
          <h2 className="mt-5 font-serif text-[44px] font-semibold leading-[1] md:text-[64px]">
            A governed academic operations center.
          </h2>
        </div>
        <div className="col-span-4 md:col-span-7">
          <div className="paper-card p-5 md:p-6">
            <div className="flex items-start justify-between gap-6 border-b border-carbon/10 pb-6">
              <div>
                <p className="font-structural text-[13px] font-semibold uppercase text-cherry">Central Orchestrator</p>
                <h3 className="mt-2 font-structural text-[28px] font-semibold">BOB Orchestrator</h3>
              </div>
              <LockKeyhole className="mt-1 text-cherry" size={24} strokeWidth={1.5} />
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {["Task routing", "Confidence reconciliation", "Branch governance"].map((item) => (
                <div className="rounded-[14px] border border-carbon/10 px-4 py-3 font-structural text-[13px] font-semibold text-carbon/72" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="editorial-grid mt-8">
        {agents.map(({ name, role, icon: Icon, outputs, signal }, index) => (
          <motion.article
            className="paper-card col-span-4 min-h-[300px] p-5 md:col-span-3"
            key={name}
            {...reveal}
            transition={{ duration: 0.32, delay: index * 0.04, ease: [0, 0, 0.2, 1] }}
          >
            <div className="flex items-start justify-between">
              <Icon className="text-cherry" size={24} strokeWidth={1.5} />
              <span className="font-structural text-[13px] font-semibold text-camel">0{index + 1}</span>
            </div>
            <h3 className="mt-8 font-structural text-[22px] font-semibold">{name}</h3>
            <p className="mt-2 text-[14px] leading-6 text-carbon/68">{role}</p>
            <div className="mt-7 space-y-3">
              {outputs.map((output) => (
                <div className="flex items-center gap-2 text-[13px] text-carbon/70" key={output}>
                  <CheckCircle2 size={15} strokeWidth={1.5} className="text-cherry" />
                  {output}
                </div>
              ))}
            </div>
            <div className="mt-8 h-px bg-carbon/10" />
            <p className="mt-4 font-structural text-[13px] font-semibold text-cherry">{signal}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function WorkflowDemo() {
  return (
    <section id="workflow-demo" className="border-y border-carbon/10 bg-carbon text-linen">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <motion.div className="editorial-grid" {...reveal}>
          <div className="col-span-4 md:col-span-4">
            <SectionKicker value="Workflow Demo" inverted />
            <h2 className="mt-5 font-serif text-[44px] font-semibold leading-[1] md:text-[58px]">
              Execution states stay visible from intake to output.
            </h2>
          </div>
          <div className="col-span-4 md:col-span-8">
            <div className="rounded-[20px] border border-linen/12 bg-linen/[0.035] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-linen/12 pb-5">
                <div className="flex items-center gap-3">
                  <LayoutDashboard size={20} strokeWidth={1.5} className="text-camel" />
                  <span className="font-structural text-[13px] font-semibold uppercase text-linen/72">Project ARC-204</span>
                </div>
                <span className="rounded-full border border-camel/40 px-3 py-1 font-structural text-[13px] font-semibold text-camel">
                  Low-confidence branch armed
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                {workflowStates.map((state, index) => {
                  const active = index <= 5;
                  return (
                    <div className="grid grid-cols-[32px_1fr_auto] items-center gap-4" key={state}>
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full border ${active ? "border-camel bg-camel text-carbon" : "border-linen/18 text-linen/40"}`}>
                        {active ? <CheckCircle2 size={16} strokeWidth={1.5} /> : <CircleDot size={16} strokeWidth={1.5} />}
                      </div>
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <p className={`font-structural text-[14px] font-semibold ${active ? "text-linen" : "text-linen/42"}`}>{state}</p>
                          <span className="font-structural text-[12px] text-linen/42">{String(index + 1).padStart(2, "0")}</span>
                        </div>
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-linen/10">
                          <div className={`h-full ${active ? "state-line" : "bg-linen/12"}`} style={{ width: active ? `${Math.min(100, 34 + index * 9)}%` : "18%" }} />
                        </div>
                      </div>
                      <ChevronRight className={active ? "text-camel" : "text-linen/24"} size={18} strokeWidth={1.5} />
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[16px] border border-rose/40 bg-rose/10 p-4">
                  <div className="flex items-center gap-3 font-structural text-[13px] font-semibold text-linen">
                    <GitFork size={16} strokeWidth={1.5} className="text-camel" />
                    Low Confidence
                  </div>
                  <p className="mt-3 text-[13px] leading-6 text-linen/66">
                    If prediction confidence drops below threshold, BOB triggers re-analysis and an alternative weightage pass.
                  </p>
                </div>
                <div className="rounded-[16px] border border-camel/30 bg-camel/10 p-4">
                  <div className="flex items-center gap-3 font-structural text-[13px] font-semibold text-linen">
                    <FileUp size={16} strokeWidth={1.5} className="text-camel" />
                    Source Trace
                  </div>
                  <p className="mt-3 text-[13px] leading-6 text-linen/66">
                    Every revision output carries evidence links back to syllabus, notes, textbooks, and PYQ recurrence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Modes() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
      <motion.div className="editorial-grid" {...reveal}>
        <div className="col-span-4 md:col-span-4">
          <SectionKicker value="Branching Logic" />
          <h2 className="mt-5 font-serif text-[44px] font-semibold leading-[1] md:text-[58px]">
            Exam mode and time pressure change the route.
          </h2>
        </div>
        <div className="col-span-4 grid gap-5 md:col-span-8 md:grid-cols-2">
          {modes.map(({ name, icon: Icon, focus, outputs }) => (
            <article className="paper-card p-6" key={name}>
              <div className="flex items-center justify-between border-b border-carbon/10 pb-5">
                <h3 className="font-structural text-[24px] font-semibold">{name}</h3>
                <Icon size={24} strokeWidth={1.5} className="text-cherry" />
              </div>
              <p className="mt-5 text-[15px] leading-7 text-carbon/70">{focus}</p>
              <p className="mt-6 font-structural text-[13px] font-semibold uppercase text-camel">Outputs</p>
              <p className="mt-2 text-[15px] leading-7 text-carbon/78">{outputs}</p>
            </article>
          ))}
        </div>
      </motion.div>
      <motion.div className="mt-8 grid gap-4 md:grid-cols-4" {...reveal}>
        {timeModes.map(([name, duration, focus]) => (
          <div className="paper-card p-5" key={name}>
            <div className="flex items-center justify-between gap-4">
              <TimerReset size={18} strokeWidth={1.5} className="text-cherry" />
              <span className="font-structural text-[13px] font-semibold text-camel">{duration}</span>
            </div>
            <h3 className="mt-7 font-structural text-[20px] font-semibold">{name}</h3>
            <p className="mt-3 text-[13px] leading-6 text-carbon/64">{focus}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function Governance() {
  return (
    <section id="about" className="border-t border-carbon/10 bg-parchment/55">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
        <motion.div className="editorial-grid" {...reveal}>
          <div className="col-span-4 md:col-span-5">
            <SectionKicker value="Governed Intelligence" />
            <h2 className="mt-5 font-serif text-[44px] font-semibold leading-[1] md:text-[58px]">
              Structured reasoning for academic operations.
            </h2>
          </div>
          <div className="col-span-4 md:col-span-7">
            <div className="grid gap-4 md:grid-cols-2">
              {systemSignals.map(({ label, value, icon: Icon }) => (
                <div className="rounded-[20px] border border-carbon/10 bg-linen p-5" key={label}>
                  <Icon className="text-cherry" size={22} strokeWidth={1.5} />
                  <p className="mt-6 font-structural text-[13px] font-semibold uppercase text-camel">{label}</p>
                  <p className="mt-2 text-[16px] leading-7 text-carbon/78">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-carbon/10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-8 font-structural text-[13px] text-carbon/58 md:flex-row md:items-center md:justify-between md:px-12">
        <p>ArcMatrix / The Academic Architect</p>
        <p>Built for IBM BOB Hackathon on lablab.ai</p>
      </div>
    </footer>
  );
}

function SectionKicker({ value, inverted = false }: { value: string; inverted?: boolean }) {
  return (
    <p className={`font-structural text-[13px] font-semibold uppercase ${inverted ? "text-camel" : "text-cherry"}`}>
      {value}
    </p>
  );
}

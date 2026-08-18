"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const headline = {
  name: "Parimal Chakole",
  title: "AI Technical Project Manager | PMP® | CSM®",
  summary:
    "Technical Project Management professional with 6+ years leading AI, SaaS, hospitality and enterprise delivery initiatives. Experienced in managing cross-functional teams, AI/LLM programs, Agile delivery, stakeholder management and customer success.",
};

const experiences = [
  {
    company: "Turing",
    role: "Lead Business Analyst / TPM",
    period: "Sep 2024 – Apr 2025",
    description: [
      "Led AI initiatives for Apple and Meta",
      "Managed globally distributed teams",
      "LLM Evaluation",
      "Prompt Engineering",
      "Dataset Curation",
      "KPI Reporting",
      "Governance",
      "Delivery Management",
    ],
  },
  {
    company: "HotelKey",
    role: "Scrum Master",
    period: "Jun 2023 – Jul 2024",
    description: [
      "Sprint Planning",
      "Retrospectives",
      "Release Planning",
      "Cross-functional Leadership",
      "Stakeholder Management",
    ],
  },
  {
    company: "Amazon",
    role: "Senior Compliance Associate",
    period: "Nov 2019 – May 2023",
    description: [
      "Process Improvement",
      "SOP Governance",
      "AI Annotation",
      "Operational Excellence",
    ],
  },
  {
    company: "HotelKey",
    role: "Technical Support Lead",
    period: "",
    description: [],
  },
  {
    company: "Mphasis",
    role: "Technical Associate",
    period: "",
    description: [],
  },
];

const skills = [
  "Project Management",
  "Program Management",
  "Technical Program Management",
  "Agile",
  "Scrum",
  "Jira",
  "Confluence",
  "Azure DevOps",
  "AI",
  "Generative AI",
  "LLM Evaluation",
  "Prompt Engineering",
  "AI Safety",
  "RLHF",
  "SFT",
  "SQL",
  "APIs",
  "Stakeholder Management",
  "Risk Management",
  "Delivery Management",
];

const certifications = ["PMP®", "Certified ScrumMaster®", "Six Sigma Green Belt"];

const projects = [
  {
    title: "AI Program Delivery Framework",
    category: "LLM / Governance / TPM",
    description:
      "Architected governance and delivery processes for enterprise AI programs across customer-facing and internal stakeholders, aligning LLM quality, risk, and execution metrics.",
    impact: "Improved delivery visibility and governance across global teams",
    stack: ["LLM Evaluation", "Prompt Engineering", "Governance", "KPI Reporting"],
  },
  {
    title: "Model Quality & Evaluation Ops",
    category: "AI Quality / Data Ops",
    description:
      "Built evaluation workflows that connected prompt quality, dataset curation, and KPI reporting to ensure scalable and measurable AI output quality.",
    impact: "Enabled objective quality tracking and faster issue resolution",
    stack: ["Dataset Curation", "Evaluation", "Reporting", "AI Safety"],
  },
  {
    title: "Agile Transformation Enablement",
    category: "Delivery / Scrum",
    description:
      "Facilitated sprint planning, retrospectives, and release readiness across cross-functional teams to improve predictability and stakeholder alignment.",
    impact: "Improved team productivity and delivery consistency",
    stack: ["Scrum", "Jira", "Stakeholder Mgmt", "Release Planning"],
  },
];

const achievements = [
  "6+ years of end-to-end technical project leadership",
  "Led AI initiatives at Apple and Meta",
  "Worked across enterprise, SaaS, and hospitality delivery environments",
  "Certified in PMP®, CSM®, and Six Sigma Green Belt",
  "Strong record in stakeholder management and operational excellence",
];

const contact = {
  email: "parimal7786@gmail.com",
  phone: "+91 9423636993",
  linkedin: "https://www.linkedin.com/in/parimalchakole7786/",
};

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-[0.28em] text-sky-200/80">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-surface opacity-60" />
      <div className="aurora left-[-8rem] top-12 bg-sky-400/30" />
      <div className="aurora right-[-8rem] top-60 bg-violet-500/20" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <a href="#home" className="flex items-center gap-3 text-sm font-medium tracking-[0.24em] text-slate-200 uppercase">
           <Image
  src="/profile.jpg"
  alt="Parimal Chakole"
  width={36}
  height={36}
  className="h-9 w-9 rounded-full border border-sky-300/30 object-cover"
/>
            Parimal
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-full border border-sky-300/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-200/60 hover:bg-sky-400/15"
          >
            Let&apos;s talk
          </a>
        </div>
      </header>

      <section id="home" className="relative mx-auto max-w-6xl px-6 pb-14 pt-16 md:px-8 md:pb-20 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sky-100/85">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for strategic AI delivery
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-300">AI Technical Project Manager</p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.96] tracking-[-0.06em] text-white md:text-6xl xl:text-7xl">
                Driving <span className="text-gradient">AI programs</span> with clarity, velocity, and measurable business impact.
              </h1>
            </div>

            <p className="max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              {headline.summary}
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-sky-500/25 transition hover:scale-[1.01]"
              >
                View AI projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 bg-white/4 px-6 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-300/40 hover:bg-white/6"
              >
                Contact me
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/4 px-3 py-2">PMP®</span>
              <span className="rounded-full border border-white/10 bg-white/4 px-3 py-2">CSM®</span>
              <span className="rounded-full border border-white/10 bg-white/4 px-3 py-2">6+ Years</span>
              <span className="rounded-full border border-white/10 bg-white/4 px-3 py-2">AI + SaaS + Enterprise</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 md:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(125,211,252,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(167,139,250,0.18),transparent_28%)]" />
              <div className="relative rounded-[1.5rem] border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-slate-950/40">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Portfolio</span>
                </div>

                <div className="mb-6 flex items-center gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-400/25 to-violet-500/15">
                    <img
                      src="/profile.jpg"
                      alt="Parimal Chakole profile"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-white">{headline.name}</p>
                    <p className="text-sm text-slate-300">{headline.title}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    ["AI Governance", "Enterprise programs"],
                    ["LLM Quality", "Evaluation & reporting"],
                    ["Agile Delivery", "Cross-functional execution"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-slate-300">{label}</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-sky-200">Live</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500" />
                      </div>
                      <p className="mt-3 text-sm text-slate-400">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section id="about" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="About" title="Building AI programs that bridge strategy, execution, and trust." />
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[2rem] p-6 md:p-8">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 text-xl text-sky-200">
              PM
            </div>
            <p className="text-lg leading-8 text-slate-200">
              I am a technical project management professional helping teams turn ambitious AI ideas into governed, measurable delivery outcomes.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Focus", "AI, SaaS, and enterprise delivery"],
              ["Leadership", "Cross-functional team orchestration"],
              ["Methodology", "Agile + governance + stakeholder alignment"],
              ["Impact", "Practical execution from strategy to launch"],
            ].map(([label, value]) => (
              <div key={label} className="glass-panel rounded-[1.5rem] p-5">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                <p className="text-base leading-7 text-slate-100">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="Experience" title="Program leadership across AI, operations, and agile delivery." />
        <div className="relative ml-2 space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-0.5rem)] before:w-px before:bg-gradient-to-b before:from-sky-400/40 before:via-white/15 before:to-transparent">
          {experiences.map((item, index) => (
            <div key={`${item.company}-${item.role}`} className="relative pl-12">
              <div className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-sky-300/40 bg-slate-950 text-xs font-medium text-sky-200">
                {index + 1}
              </div>
              <div className="glass-panel rounded-[1.75rem] p-6 md:p-7">
                <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xl font-semibold text-white">{item.company}</p>
                    <p className="text-base text-sky-100/90">{item.role}</p>
                  </div>
                  {item.period ? <span className="text-sm text-slate-400">{item.period}</span> : null}
                </div>

                {item.description.length > 0 ? (
                  <ul className="grid gap-2 text-sm leading-7 text-slate-300 md:grid-cols-2">
                    {item.description.map((entry) => (
                      <li key={entry} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="AI Projects" title="Programs designed to move from experimentation to trusted delivery." />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="glass-panel group rounded-[1.9rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full border border-sky-400/25 bg-sky-400/8 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-sky-100">
                  {project.category}
                </span>
                <span className="text-xl text-sky-200">↗</span>
              </div>

              <h3 className="mb-4 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mb-5 text-sm leading-7 text-slate-300">{project.description}</p>

              <div className="mb-5 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-slate-200">
                <span className="text-sky-200">Impact:</span> {project.impact}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="Skills" title="A delivery toolkit spanning AI, governance, and execution." />
        <div className="glass-panel rounded-[2rem] p-6 md:p-8">
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-slate-200 shadow-[0_0_0_1px_rgba(148,163,184,0.05)]">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="Certifications" title="Credentials that reinforce strategic execution and quality delivery." />
        <div className="grid gap-5 md:grid-cols-3">
          {certifications.map((certification) => (
            <div key={certification} className="glass-panel rounded-[1.6rem] p-6 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-sky-300/40 bg-sky-500/10 text-lg text-sky-200">
                ✓
              </div>
              <p className="text-lg font-medium text-white">{certification}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="achievements" className="section-shell mx-auto max-w-6xl px-6 py-20 md:px-8">
        <SectionHeading eyebrow="Achievements" title="A track record of dependable, measurable program performance." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {achievements.map((achievement) => (
            <div key={achievement} className="glass-panel rounded-[1.5rem] p-5 text-sm leading-7 text-slate-200">
              {achievement}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:px-8">
        <div className="glass-panel rounded-[2.1rem] p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-sky-100/80">Contact</p>
              <h2 className="mb-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Let&apos;s build the next AI milestone together.
              </h2>
              <p className="max-w-lg text-base leading-8 text-slate-300">
                I partner with teams that want clear delivery, better AI governance, and disciplined execution from strategy through rollout.
              </p>
            </div>

            <div className="space-y-4 text-base text-slate-100">
              <a href={`mailto:${contact.email}`} className="block rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-300/35 hover:bg-white/[0.05]">
                Email: <span className="text-sky-200">{contact.email}</span>
              </a>
              <a href={`tel:${contact.phone}`} className="block rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-300/35 hover:bg-white/[0.05]">
                Phone: <span className="text-sky-200">{contact.phone}</span>
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="block rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-300/35 hover:bg-white/[0.05]">
                LinkedIn: <span className="text-sky-200">parimalchakole7786</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

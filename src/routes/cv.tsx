import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, Printer } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/motion/Button";
import {
  certifications,
  education,
  experience,
  identity,
  projects,
  researchWork,
  type Certification,
  type Project,
} from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

const TOP: Project["image"][] = ["robot", "bengaliDisaster", "chabagan"];
const RECOGNITION: Certification["key"][] = [
  "mlContest",
  "iccit2026",
  "aiBuildersHackathon",
  "pytorchBootcamp",
  "industrialAutomation",
];
const SKILLS = [
  ["Machine learning", "PyTorch, deep Q-networks, supervised learning, model evaluation"],
  ["Robotics", "ROS 2, Gazebo, LiDAR navigation, ESP32, Raspberry Pi, Arduino"],
  ["Software", "Python, JavaScript, React, Next.js, Node.js, MongoDB, C/C++ basics, Linux, Git"],
  ["Automation", "Siemens TIA Portal, PLC ladder logic, HMI, MATLAB/Simulink"],
] as const;
const WORK = ["Freelancing", "MERN Stack Mentorship"];

export const Route = createFileRoute("/cv")({
  head: () => {
    const title = `${identity.name} | One-page CV`;
    const description =
      "One page on Md. Shahdath Hussain: research, top three projects, skills, experience and contact. Print it or save it as a PDF.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/cv` },
        { property: "og:image", content: `${SITE_URL}/social-card.jpg` },
        { name: "twitter:image", content: `${SITE_URL}/social-card.jpg` },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/cv` }],
    };
  },
  component: Cv,
});

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-part grid gap-x-8 gap-y-3 border-t border-border py-6 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Entry({ title, meta, children }: { title: string; meta?: string; children?: ReactNode }) {
  return (
    <div className="cv-entry">
      <h3 className="font-semibold leading-snug text-foreground">{title}</h3>
      {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
      {children && <p className="mt-1 text-sm leading-relaxed text-foreground/85">{children}</p>}
    </div>
  );
}

function Cv() {
  const top = TOP.flatMap((k) => projects.filter((p) => p.image === k));
  const awards = RECOGNITION.flatMap((k) => certifications.filter((c) => c.key === k));
  const jobs = WORK.flatMap((t) => experience.filter((e) => e.title === t));
  return (
    <div className="cv-page min-h-screen bg-background text-foreground">
      <div className="cv-bar sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Full portfolio
          </Link>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => window.print()}>
              <Printer size={14} /> Save as PDF
            </Button>
            <Button href={`mailto:${identity.email}`}>
              <Mail size={14} /> Email me
            </Button>
          </div>
        </div>
      </div>

      <main className="cv-sheet mx-auto max-w-4xl px-5 pb-16 pt-10">
        <header className="pb-7">
          <h1 className="font-display text-[clamp(1.9rem,1.2rem+3vw,3rem)] font-extrabold leading-none tracking-tight">
            {identity.name}
          </h1>
          <p className="mt-3 text-base text-foreground">
            EEE undergraduate at CUET working on reinforcement learning, robotics and web
            development
          </p>
          <p className="mt-1 text-sm text-foreground">
            Open to internships, research positions and freelance projects
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            {[
              [identity.email, `mailto:${identity.email}`],
              [short(identity.github), identity.github],
              [short(identity.linkedin), identity.linkedin],
              [short(SITE_URL), SITE_URL],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="underline-offset-4 hover:text-primary hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <Part title="Research">
          {researchWork.map((w) => (
            <Entry key={w.title} title={w.title} meta={w.venueLabel} />
          ))}
        </Part>
        <Part title="Top projects">
          {top.map((p) => (
            <Entry key={p.title} title={p.title} meta={p.tech.join(", ")}>
              {p.summary}
            </Entry>
          ))}
        </Part>
        <Part title="Experience">
          {jobs.map((j) => (
            <Entry key={j.title} title={j.title} meta={j.period}>
              {j.body}
            </Entry>
          ))}
        </Part>
        <Part title="Skills">
          <dl className="space-y-1.5 text-sm">
            {SKILLS.map(([k, v]) => (
              <div key={k} className="sm:flex sm:gap-3">
                <dt className="w-36 shrink-0 font-semibold">{k}</dt>
                <dd className="text-foreground/85">{v}</dd>
              </div>
            ))}
          </dl>
        </Part>
        <Part title="Recognition">
          <ul className="space-y-1.5 text-sm">
            {awards.map((a) => (
              <li key={a.key}>
                <span className="font-semibold">{a.title}</span>
                <span className="text-muted-foreground">, {a.award.toLowerCase()}</span>
              </li>
            ))}
          </ul>
        </Part>
        <Part title="Education">
          <Entry
            title={education.program}
            meta={`${education.institution}. ${education.graduation}`}
          />
        </Part>
      </main>
    </div>
  );
}

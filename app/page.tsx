'use client';

import React, { useMemo, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

type Project = {
  name: string;
  description: string;
  href: string;
  tags: string[];
  status?: string;
};

export default function Page() {
  const projects = useMemo<Project[]>(
    () => [
      {
        name: 'WingIt',
        description: 'Real-time presentation engine with auto-generated slides, transcript, and voice.',
        href: 'https://wingit.dev',
        tags: ['Next.js', 'Postgres', 'OTel', 'AI'],
        status: 'Live',
      },
      {
        name: 'HorcruxC',
        description: 'Experimental systems + tooling — brand-forward, sharp, minimal, intense.',
        href: 'https://horcrux.inc',
        tags: ['Brand', 'Tools', 'R&D'],
      },
      {
        name: 'SDN OpenAPI',
        description: 'A clean OpenAPI surface for OFAC SDN list workflows and integrations.',
        href: 'https://sdn-openapi.netlify.app',
        tags: ['OpenAPI', 'Docs', 'Netlify'],
      },
      {
        name: 'Devs.Miami',
        description: 'This site: the hub. Projects, writing, experiments, and proof-of-work.',
        href: 'https://devs.miami',
        tags: ['Hub', 'Portfolio'],
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#06070A] text-white selection:bg-white/20 selection:text-white">
      <GlobalBg />

      <TopNav />

      <main className="relative">
        <Hero />
        <SectionShell
          eyebrow="PROJECTS"
          title="Shipping is the brand."
          subtitle="A curated set of builds: live products, sharp experiments, and work that holds up under scrutiny."
        >
          <ProjectGrid projects={projects} />
        </SectionShell>

        <SectionShell
          eyebrow="ABOUT"
          title="Devs.Miami is a studio mindset."
          subtitle="Systems, product, infrastructure, and aesthetics. The goal is simple: ship real things, document clearly, iterate fast."
        >
          <AboutBlocks />
        </SectionShell>

        <CTA />
        <Footer />
      </main>
    </div>
  );
}

/* ----------------------------- UI: Background ----------------------------- */

function GlobalBg() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Parallax layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -320]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 0.85, 0.6]);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* soft radial glow */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute -top-40 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(130,87,255,0.22),rgba(0,0,0,0)_60%)] blur-2xl"
      />
      {/* second glow */}
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute top-40 left-[15%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,194,255,0.16),rgba(0,0,0,0)_58%)] blur-2xl"
      />
      {/* grid */}
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:56px_56px]" />
      {/* noise overlay */}
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22240%22 height=%22240%22><filter id=%22n%22 x=%220%22 y=%220%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22240%22 height=%22240%22 filter=%22url(%23n)%22 opacity=%220.35%22/></svg>')]" />
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_35%,rgba(0,0,0,0.75)_100%)]" />
    </div>
  );
}

/* --------------------------------- Nav ---------------------------------- */

function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/25 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" className="group inline-flex items-center gap-3">
          <span className="h-8 w-8 rounded-xl bg-white/10 ring-1 ring-white/15 transition group-hover:bg-white/15" />
          <span className="text-sm font-semibold tracking-wide">Devs.Miami</span>
        </a>
        <nav className="flex items-center gap-2 text-sm text-white/75">
          <NavLink href="#projects" label="Projects" />
          <NavLink href="#about" label="About" />
          <NavLink href="#contact" label="Contact" />
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white"
    >
      {label}
    </a>
  );
}

/* --------------------------------- Hero --------------------------------- */

function Hero() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-14 sm:pt-24">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            Hub for shipped products + experiments
          </motion.div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            <TextFill>Modern software</TextFill>
            <span className="text-white/70"> — built loud, shipped clean.</span>
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
            Devs.Miami links my most developed work: WingIt, HorcruxC, SDN OpenAPI — plus the
            experiments that prove velocity, taste, and engineering depth.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <PrimaryButton href="#projects" label="Explore projects" />
            <GhostButton href="#contact" label="Contact" />
          </div>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}

/**
 * “Horcrux-style” text fill:
 * - text is transparent
 * - gradient background is clipped to the text
 * - we animate background size/position so it looks like it fills in
 */
function TextFill({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      className="relative inline-block text-transparent bg-clip-text bg-[linear-gradient(90deg,rgba(255,255,255,0.15),rgba(255,255,255,0.95),rgba(140,110,255,0.95),rgba(0,200,255,0.85),rgba(255,255,255,0.95))] [background-size:220%_100%]"
      initial={{ backgroundPositionX: '120%' }}
      animate={{ backgroundPositionX: '0%' }}
      transition={{ duration: 1.15, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  );
}

function HeroShowcase() {
  // A big glass card with parallax-ish inner motion
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div ref={ref} className="relative">
      <motion.div
        style={{ y }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_40px_120px_rgba(0,0,0,0.55)]"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <div className="text-xs text-white/60">Featured</div>
            <div className="text-xl font-semibold tracking-tight">WingIt</div>
            <div className="max-w-xl text-sm leading-relaxed text-white/70">
              Real-time slide generation + transcript + voice. Built with obsessive observability and
              product polish.
            </div>
          </div>

          <a
            href="https://wingit.dev"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-2 text-sm text-white/80 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
          >
            Open wingit.dev
            <span className="transition group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <MiniStat label="Focus" value="Shipping + clarity" />
          <MiniStat label="Aesthetic" value="Progressive minimal" />
          <MiniStat label="Stack" value="Next + TS + Tailwind" />
        </div>

        {/* shimmer */}
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -left-40 top-0 h-full w-80 rotate-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)] blur-xl" />
        </div>
      </motion.div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs text-white/55">{label}</div>
      <div className="pt-1 text-sm font-medium text-white/85">{value}</div>
    </div>
  );
}

/* ------------------------------ Sections Shell ---------------------------- */

function SectionShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const id = eyebrow.toLowerCase() === 'projects' ? 'projects' : eyebrow.toLowerCase() === 'about' ? 'about' : undefined;

  return (
    <section id={id} className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <div className="flex flex-col gap-4">
        <div className="text-xs font-medium tracking-[0.2em] text-white/50">{eyebrow}</div>
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
          {subtitle}
        </p>
      </div>
      <div className="pt-10">{children}</div>
    </section>
  );
}

/* ----------------------------- Project Grid ------------------------------ */

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((p) => (
        <TiltCard key={p.name} project={p} />
      ))}
    </div>
  );
}

function TiltCard({ project }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 200, damping: 18, mass: 0.25 });
  const sy = useSpring(my, { stiffness: 200, damping: 18, mass: 0.25 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px);
    my.set(py);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={project.href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 blur-2xl transition group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(140,110,255,0.28),transparent_60%)]" />

      <div className="relative" style={{ transform: 'translateZ(20px)' }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold tracking-tight">{project.name}</div>
            <div className="pt-2 text-sm leading-relaxed text-white/70">{project.description}</div>
          </div>
          {project.status ? (
            <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
              {project.status}
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/65"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
          Open <span className="transition group-hover:translate-x-0.5">→</span>
        </div>
      </div>

      {/* shine */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100">
        <div className="absolute -left-24 top-0 h-full w-40 rotate-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] blur-xl" />
      </div>
    </motion.a>
  );
}

/* --------------------------------- About -------------------------------- */

function AboutBlocks() {
  const items = [
    {
      title: 'Product polish',
      body: 'I care about UX, clarity, and momentum. Less “portfolio,” more “proof of work.”',
    },
    {
      title: 'Systems + infra',
      body: 'I build reliable platforms: observability, deployment, cost tracking, and ops discipline.',
    },
    {
      title: 'Taste + speed',
      body: 'Aesthetic matters. Shipping matters more. The intersection is the point.',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((it) => (
        <motion.div
          key={it.title}
          className="rounded-3xl border border-white/10 bg-white/5 p-6"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="text-sm font-semibold">{it.title}</div>
          <div className="pt-2 text-sm leading-relaxed text-white/70">{it.body}</div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------------------------------- CTA --------------------------------- */

function CTA() {
  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-medium tracking-[0.2em] text-white/50">CONTACT</div>
            <div className="pt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Want to build something sharp?
            </div>
            <div className="pt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              Reach out and reference a project you saw here. That makes it easy to jump straight into
              real conversation.
            </div>
          </div>
          <div className="flex gap-3 pt-3 sm:pt-0">
            <PrimaryButton href="mailto:rob@devs.miami" label="Email" />
            <GhostButton href="https://github.com/melroser" label="GitHub" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Devs.Miami</div>
        <div className="flex gap-4">
          <a className="hover:text-white" href="https://www.linkedin.com/in/themelroser/">
            LinkedIn
          </a>
          <a className="hover:text-white" href="https://melroser.com">
            melroser.com
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------- Buttons -------------------------------- */

function PrimaryButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:translate-y-[-1px] hover:bg-white/90"
    >
      {label}
    </a>
  );
}

function GhostButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/20 px-5 py-2.5 text-sm font-semibold text-white/85 transition hover:border-white/25 hover:bg-white/10"
    >
      {label}
    </a>
  );
}

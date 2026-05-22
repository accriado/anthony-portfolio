"use client";

import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Sobre mí", href: "#about" },
  { name: "Habilidades", href: "#skills" },
  { name: "Proyectos", href: "#projects" },
  { name: "Investigación", href: "#research" },
  { name: "Contacto", href: "#contact" },
];

const stats = [
  { value: "10+", label: "Años aplicando ingeniería industrial y datos" },
  { value: "Azure + Databricks", label: "Stack principal para analítica y automatización" },
  { value: "AI orientada a procesos", label: "Modelos y pipelines para toma de decisiones" },
];

const focusAreas = [
  {
    title: "Arquitectura cloud",
    description:
      "Diseño de soluciones en Azure y plataformas modernas con gobernanza, seguridad y escalabilidad para operaciones industriales y analíticas.",
  },
  {
    title: "Data Engineering",
    description:
      "Construcción de pipelines con Python y SQL para integración, transformación, modelado y entrega de datos confiables en Databricks.",
  },
  {
    title: "Inteligencia artificial aplicada",
    description:
      "Desarrollo de modelos predictivos y automatización inteligente para optimizar procesos, calidad, mantenimiento y decisiones operativas.",
  },
];

type SkillIconProps = {
  className?: string;
};

function AzureIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="url(#azure-gradient)" />
      <path d="M19 40L29 18H35L25 40H19Z" fill="white" fillOpacity="0.95" />
      <path d="M37 40L34 30H41L43 40H37Z" fill="white" fillOpacity="0.88" />
      <defs>
        <linearGradient id="azure-gradient" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PythonIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M22 16c-7 0-10 3-10 10v12c0 7 3 10 10 10h4v-7h-4c-2 0-3-1-3-3V26c0-2 1-3 3-3h4v-7h-4Z" fill="#22C55E" />
      <path d="M42 16c7 0 10 3 10 10v12c0 7-3 10-10 10h-4v-7h4c2 0 3-1 3-3V26c0-2-1-3-3-3h-4v-7h4Z" fill="#38BDF8" />
      <path d="M26 24h12v7H26z" fill="#0F172A" fillOpacity="0.95" />
      <circle cx="24" cy="18" r="3" fill="#22C55E" />
      <circle cx="40" cy="46" r="3" fill="#38BDF8" />
    </svg>
  );
}

function DatabricksIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M12 22L32 12l20 10-20 10-20-10Z" fill="#22D3EE" fillOpacity="0.95" />
      <path d="M12 32L32 22l20 10-20 10-20-10Z" fill="#67E8F9" fillOpacity="0.9" />
      <path d="M12 42L32 32l20 10-20 10-20-10Z" fill="#A5F3FC" fillOpacity="0.85" />
      <circle cx="32" cy="14" r="2.5" fill="#F8FAFC" />
    </svg>
  );
}

function SqlIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M18 18h28v28H18z" fill="#0F172A" fillOpacity="0.9" />
      <path d="M24 24h16v4H24z" fill="#38BDF8" />
      <path d="M24 32h12v4H24z" fill="#22C55E" />
      <path d="M24 40h10v4H24z" fill="#F59E0B" />
      <path d="M42 34a8 8 0 1 1-8 8" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M39 40l-2 2" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SparkIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M33 10l-14 18h12l-8 18 18-24h-10l6-12Z" fill="#FACC15" />
      <circle cx="32" cy="32" r="24" stroke="#FDE68A" strokeWidth="2" />
    </svg>
  );
}

function ReactIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="10" fill="#67E8F9" fillOpacity="0.25" stroke="#67E8F9" strokeWidth="3" />
      <path d="M32 12c12 0 22 6 22 20s-10 20-22 20S10 46 10 32 20 12 32 12Z" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 12c-12 0-22 6-22 20s10 20 22 20" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 12c12 0 22 6 22 20s-10 20-22 20" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="3" fill="#F8FAFC" />
    </svg>
  );
}

function AngularIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M32 10l16 6-3 24-13 8-13-8-3-24 16-6Z" fill="#F43F5E" fillOpacity="0.96" />
      <path d="M32 14l11 4-2 17-9 5-9-5-2-17 11-4Z" fill="#FED7E2" fillOpacity="0.95" />
      <path d="M32 20l4 10h-2l-1 3h-2l-1-3h-2l4-10Z" fill="#881337" />
    </svg>
  );
}

function NextJsIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="14" fill="#0F172A" />
      <path d="M39 20l-13 24h6l11-20h-4Z" fill="#F8FAFC" />
      <circle cx="22" cy="22" r="4" fill="#F8FAFC" fillOpacity="0.9" />
    </svg>
  );
}

function AIIcon({ className }: SkillIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="16" fill="url(#ai-gradient)" />
      <path d="M24 30c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8Z" fill="#F8FAFC" fillOpacity="0.96" />
      <path d="M32 18v6" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 46v-6" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 32h6" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 32h6" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 22l4 4" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 22l-4 4" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 42l4-4" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 42l-4-4" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="ai-gradient" x1="12" y1="10" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const skillCards = [
  {
    name: "Azure",
    badge: "Cloud",
    description: "Arquitectura, despliegues y gobernanza en entornos empresariales y analíticos.",
    icon: AzureIcon,
  },
  {
    name: "Python",
    badge: "Automatización",
    description: "ETL, modelado, scripting y orquestación de procesos con librerías modernas.",
    icon: PythonIcon,
  },
  {
    name: "AI",
    badge: "Inteligencia",
    description: "Modelos predictivos, automatización inteligente y flujos de decisión orientados a procesos.",
    icon: AIIcon,
  },
  {
    name: "Databricks",
    badge: "Data Engineering",
    description: "Pipelines escalables, notebooks colaborativos y analítica avanzada sobre lakehouse.",
    icon: DatabricksIcon,
  },
  {
    name: "SQL",
    badge: "Datos",
    description: "Modelado relacional, transformación y reporting para decisiones basadas en evidencia.",
    icon: SqlIcon,
  },
  {
    name: "Spark",
    badge: "Procesamiento",
    description: "Procesamiento distribuido para grandes volúmenes y cargas analíticas complejas.",
    icon: SparkIcon,
  },
  {
    name: "React",
    badge: "Frontend",
    description: "Interfaces reactivas, experiencia de usuario y componentes escalables.",
    icon: ReactIcon,
  },
  {
    name: "Angular",
    badge: "Frontend",
    description: "Aplicaciones empresariales, patrones de inyección y consistencia en interfaces.",
    icon: AngularIcon,
  },
  {
    name: "Next.js",
    badge: "Full-stack",
    description: "Plataformas web modernas con renderizado eficiente, rendimiento y estructura sólida.",
    icon: NextJsIcon,
  },
];

const projects = [
  {
    title: "Cloud dashboards",
    badge: "Cloud",
    summary:
      "Tableros operativos en Azure con métricas en tiempo real, alertas y visualización de KPIs para tomar decisiones más rápidas desde la operación.",
    outcome: "Consolidó información crítica en un solo punto de observación y mejoró el seguimiento ejecutivo.",
    accent: "from-cyan-400/20 to-sky-500/10",
    tag: "Azure • Power BI • Databricks",
  },
  {
    title: "AI applications",
    badge: "Inteligencia artificial",
    summary:
      "Modelos predictivos y automatización aplicada a mantenimiento, calidad y control de procesos con integración a flujos de trabajo reales.",
    outcome: "Aumentó la anticipación de eventos y apoyo decisiones con información probabilística y accionable.",
    accent: "from-emerald-400/20 to-lime-500/10",
    tag: "Python • ML • Databricks",
  },
  {
    title: "Web development",
    badge: "Frontend",
    summary:
      "Sitios y plataformas web con una experiencia moderna, responsiva y alineada con la estrategia de marca y la difusión de proyectos técnicos.",
    outcome: "Mejoró la percepción del trabajo técnico y facilitó la interacción con clientes, partners y equipos internos.",
    accent: "from-fuchsia-400/20 to-violet-500/10",
    tag: "Next.js • React • TypeScript",
  },
  {
    title: "Data engineering",
    badge: "Datos",
    summary:
      "Pipelines de integración, transformación y orquestación sobre Spark, SQL y Databricks para asegurar datos confiables y escalables.",
    outcome: "Redujo el esfuerzo manual, aumentó la consistencia de los datos y aceleró la entrega de analítica.",
    accent: "from-amber-400/20 to-orange-500/10",
    tag: "Spark • SQL • Python",
  },
];

const researchLinks = [
  { label: "ORCID", href: "https://orcid.org/0000-0002-1825-0097" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=example" },
  { label: "CTI Vitae", href: "https://ctivitae.com/" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroSpotlight, setHeroSpotlight] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState<Record<string, { x: number; y: number }>>({});

  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0;

      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll("[data-reveal]");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-5");
            entry.target.classList.add("opacity-100", "translate-y-0");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealTargets.forEach((target) => revealObserver.observe(target));

    return () => revealObserver.disconnect();
  }, []);

  const handleHeroMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setHeroSpotlight({ x, y });
  };

  const applyTilt = (key: string, event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -6;

    setTilt((current) => ({ ...current, [key]: { x, y } }));
  };

  const resetTilt = (key: string) => {
    setTilt((current) => ({ ...current, [key]: { x: 0, y: 0 } }));
  };

  return (
    <main className="relative isolate overflow-hidden text-slate-100">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[30] h-1 bg-slate-950/70">
        <div
          className="h-full bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(52,211,153,0.14),_transparent_18%)]" />

      <section
        id="home"
        data-reveal
        className="section-shell relative flex min-h-screen flex-col pb-16 pt-4 opacity-0 translate-y-5 transition-all duration-700 ease-out"
      >
        <header className="sticky top-4 z-20 mb-10">
          <div className="mx-auto max-w-7xl">
            <div className="glass-panel rounded-[1.5rem] px-4 py-3 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <a href="#home" className="inline-flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-sm font-bold text-slate-950">
                    AC
                  </span>
                  <span>
                    <span className="block text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">
                      Anthony
                    </span>
                    <span className="block text-xs text-slate-300">Portfolio</span>
                  </span>
                </a>

                <nav className="hidden items-center gap-2 text-sm md:flex">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.href.replace("#", "");

                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`rounded-full px-3 py-1.5 transition-all duration-300 ease-out ${
                          isActive
                            ? "bg-cyan-400/15 text-cyan-100"
                            : "text-slate-100 hover:bg-white/5 hover:text-cyan-200"
                        }`}
                      >
                        {item.name}
                      </a>
                    );
                  })}
                </nav>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((value) => !value)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/60 text-white md:hidden"
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle navigation menu"
                >
                  <span className="sr-only">Abrir menú</span>
                  <span className="space-y-1">
                    <span className="block h-0.5 w-4 bg-white" />
                    <span className="block h-0.5 w-4 bg-white" />
                    <span className="block h-0.5 w-4 bg-white" />
                  </span>
                </button>
              </div>

              {mobileMenuOpen ? (
                <div id="mobile-nav" className="mt-4 border-t border-white/10 pt-4 md:hidden">
                  <div className="flex flex-col gap-2">
                    {navItems.map((item) => {
                      const isActive = activeSection === item.href.replace("#", "");

                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={`rounded-2xl px-3 py-2 text-sm transition-all duration-300 ease-out ${
                            isActive
                              ? "bg-cyan-400/15 text-cyan-100"
                              : "text-slate-100 hover:bg-white/5 hover:text-cyan-200"
                          }`}
                        >
                          {item.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="space-y-8">
            <div
              className="animate-fade-in-up glass-panel-strong rounded-[2rem] p-[1px]"
              onMouseMove={handleHeroMove}
              onMouseLeave={() => setHeroSpotlight({ x: 50, y: 50 })}
            >
              <div
                className="rounded-[calc(2rem-1px)] p-6 sm:p-8"
                style={{
                  backgroundImage: `radial-gradient(circle at ${heroSpotlight.x}% ${heroSpotlight.y}%, rgba(34,211,238,0.2), transparent 28%), linear-gradient(135deg, rgba(15,23,42,0.95), rgba(15,23,42,0.88) 45%, rgba(15,23,42,0.82))`,
                  transition: "background-image 220ms ease-out",
                }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-100">
                  <span className="animate-gentle-pulse h-2 w-2 rounded-full bg-emerald-300" />
                  Cloud & AI Engineer
                </div>

                <div className="mt-5 space-y-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
                    Hero profesional
                  </p>
                  <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                    <span className="bg-gradient-to-r from-white via-cyan-100 to-emerald-200 bg-clip-text text-transparent">
                      Transformo procesos industriales con datos, cloud y modelos inteligentes.
                    </span>
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                    Como Ingeniero Industrial con enfoque en tecnologías cloud, desarrollo soluciones que conectan operación, analítica y automatización para impulsar productividad, calidad y decisiones basadas en evidencia.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="shine-effect rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-cyan-300"
                  >
                    Ver proyectos
                  </a>
                  <a
                    href="#contact"
                    className="shine-effect rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-cyan-300/50"
                  >
                    Contactar
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel hover-lift hover-glow rounded-[1.5rem] p-4 motion-safe:transition-all motion-safe:duration-300"
                >
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-float glass-panel-strong rounded-[2rem] p-6 sm:p-8 motion-safe:transition-transform motion-safe:duration-500">
            <div className="rounded-[1.5rem] border border-cyan-300/30 bg-slate-950/80 p-5 sm:p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Enfoque profesional</p>
              <div className="mt-5 space-y-4">
                {focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 ease-out hover:border-cyan-300/40 hover:shadow-[0_16px_45px_rgba(34,211,238,0.12)]"
                  >
                    <p className="font-semibold text-white">{area.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" data-reveal className="section-shell py-14 opacity-0 translate-y-5 transition-all duration-700 ease-out">
        <div className="glass-panel motion-safe:animate-fade-in-up rounded-[2rem] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">About me</p>
              <h2 className="section-title mt-4">
                Ingeniero Industrial enfocado en digitalización, cloud y analítica aplicada a la operación.
              </h2>
            </div>
            <div className="section-copy space-y-4">
              <p>
                Mi carrera combina ingeniería industrial, análisis de procesos y desarrollo tecnológico para mejorar la eficiencia en entornos complejos. Aplico cloud, Python, SQL y AI para transformar datos en decisiones operativas más rápidas y consistentes.
              </p>
              <p>
                Me apasiona cerrar la brecha entre la operación real y la analítica avanzada, creando soluciones que escalan, incorporan gobernanza y aportan valor medible en calidad, productividad y sustentabilidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" data-reveal className="section-shell py-14 opacity-0 translate-y-5 transition-all duration-700 ease-out">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Habilidades</p>
          <h2 className="section-title mt-4">
            Habilidades técnicas y de operación alineadas con la transformación digital industrial
          </h2>
          <p className="section-copy mt-3 max-w-2xl">
            Cada tarjeta destaca una tecnología clave con una presentación visual más moderna y enfocada en la ejecución de proyectos.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillCards.map((skill, index) => {
            const Icon = skill.icon;
            const key = `skill-${skill.name}`;
            const tiltValue = tilt[key] ?? { x: 0, y: 0 };

            return (
              <article
                key={skill.name}
                onMouseMove={(event) => applyTilt(key, event)}
                onMouseLeave={() => resetTilt(key)}
                className="glass-panel hover-lift hover-glow group motion-safe:animate-fade-in-up rounded-[1.5rem] p-5"
                style={{
                  animationDelay: `${index * 80}ms`,
                  transform: `perspective(1200px) rotateX(${tiltValue.y}deg) rotateY(${tiltValue.x}deg) translateZ(0)`,
                  transition: "transform 180ms ease-out",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950/80 ring-1 ring-white/10 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-0.5">
                    <Icon className="h-6 w-6 animate-float" />
                  </div>
                  <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100">
                    {skill.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">{skill.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{skill.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" data-reveal className="section-shell py-14 opacity-0 translate-y-5 transition-all duration-700 ease-out">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Cloud & AI projects</p>
          <h2 className="section-title mt-4">
            Proyectos orientados a la modernización industrial y la analítica avanzada
          </h2>
          <p className="section-copy mt-3 max-w-2xl">
            Cada tarjeta representa una experiencia concreta en datos, cloud, automatización o desarrollo web aplicada a la transformación operativa.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {projects.map((project, index) => {
            const key = `project-${project.title}`;
            const tiltValue = tilt[key] ?? { x: 0, y: 0 };

            return (
              <article
                key={project.title}
                onMouseMove={(event) => applyTilt(key, event)}
                onMouseLeave={() => resetTilt(key)}
                className={`glass-panel hover-lift hover-glow group motion-safe:animate-fade-in-up rounded-[1.75rem] bg-gradient-to-br ${project.accent} p-[1px]`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  transform: `perspective(1200px) rotateX(${tiltValue.y}deg) rotateY(${tiltValue.x}deg) translateZ(0)`,
                  transition: "transform 180ms ease-out",
                }}
              >
                <div className="rounded-[calc(1.75rem-1px)] bg-slate-950/85 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100">
                      {project.badge}
                    </span>
                    <span className="text-sm text-slate-300">{project.tag}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-200">{project.summary}</p>
                  <p className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-100">
                    {project.outcome}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="research" data-reveal className="section-shell py-14 opacity-0 translate-y-5 transition-all duration-700 ease-out">
        <div className="glass-panel-strong motion-safe:animate-fade-in-up rounded-[2rem] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Investigación académica</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="section-title">
                Investigación aplicada en procesos, inteligencia artificial y transformación digital
              </h2>
              <p className="section-copy mt-3 max-w-2xl">
                Mi trabajo académico y profesional se centra en optimización de procesos, análisis de datos y adopción de soluciones inteligentes para fortalecer la eficiencia operativa y la toma de decisiones.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {researchLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-cyan-300/60 hover:shadow-[0_16px_45px_rgba(34,211,238,0.14)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" data-reveal className="section-shell pb-16 pt-2 opacity-0 translate-y-5 transition-all duration-700 ease-out">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contacto</p>
            <h2 className="section-title mt-4">
              Busco conectar la ingeniería industrial con la innovación cloud y la inteligencia artificial.
            </h2>
            <p className="section-copy mt-4">
              Si buscas alguien para liderar iniciativas de analítica avanzada, modernización de procesos o soluciones en Azure y Databricks, puedo ayudarte a convertir el potencial de los datos en impacto operativo.
            </p>
          </div>

          <div className="glass-panel hover-glow motion-safe:animate-fade-in-up rounded-[2rem] p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:hello@anthonycampodonico.dev"
                className="rounded-[1.25rem] bg-emerald-400 px-4 py-4 text-sm font-semibold text-slate-950 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                hello@anthonycampodonico.dev
              </a>
              <a
                href="https://www.linkedin.com/in/anthony-campod%C3%B3nico-criado/"
                target="_blank"
                rel="noreferrer"
                className="rounded-[1.25rem] border border-white/15 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-cyan-300/50"
              >
                LinkedIn
              </a>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Puedes escribirme si estás desarrollando una iniciativa de datos, una estrategia de automatización o un proyecto de inteligencia artificial orientado a procesos.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}  
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Award,
  Calendar,
  ChevronRight,
  CircuitBoard,
  Cpu,
  Factory,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Newspaper,
  Phone,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Target,
  Twitter,
  Users,
  X,
  Zap,
} from "lucide-react";
import heroImg from "@/assets/hero-am.jpg";
import powderImg from "@/assets/powder.jpg";
import labImg from "@/assets/lab.jpg";
import partImg from "@/assets/part.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

/* ---------- Data ---------- */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Labs", href: "#labs" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Partners", href: "#partners" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const DIVISIONS = [
  { n: "01", t: "Polymer Additive Manufacturing", d: "Functional polymers, high-performance thermoplastics and multi-material printing for end-use parts.", i: Layers3 },
  { n: "02", t: "Metal Additive Manufacturing", d: "Titanium, Inconel and tool-steel processing for aerospace, defence and medical implants.", i: Cpu },
  { n: "03", t: "Ceramic Printing", d: "Advanced technical ceramics for extreme thermal, dielectric and biomedical applications.", i: Atom },
  { n: "04", t: "Bioprinting", d: "Scaffold engineering, tissue constructs and bio-inks for regenerative medicine research.", i: FlaskConical },
  { n: "05", t: "Large Scale Manufacturing", d: "Metre-scale WAAM and polymer extrusion for tooling, mobility and infrastructure.", i: Factory },
  { n: "06", t: "SLS Technology", d: "Selective Laser Sintering process development for nylon, PEEK and composite powders.", i: Zap },
  { n: "07", t: "SLM Technology", d: "Laser powder-bed fusion of high-value alloys with in-situ process monitoring.", i: Sparkles },
  { n: "08", t: "Directed Energy Deposition", d: "Repair, cladding and near-net-shape manufacturing of large metallic components.", i: Rocket },
  { n: "09", t: "Topology Optimization", d: "Physics-driven generative design for weight-critical structural components.", i: CircuitBoard },
  { n: "10", t: "Design for Additive Manufacturing", d: "DfAM training, process qualification and standards-aligned certification pathways.", i: Target },
];

const LABS = [
  { name: "Metal Powder-Bed Lab", eq: "EOS M290 · SLM 280 · Desktop Metal Shop", areas: "Titanium · Inconel · Tool steel", img: labImg },
  { name: "Polymer & Composite Lab", eq: "Stratasys F900 · Markforged X7 · HP MJF 5200", areas: "PEEK · CFRP · Nylon", img: powderImg },
  { name: "Custom SLS & Powder Plant", eq: "In-house SLS · Gas atomizer · Sieving line", areas: "Process R&D · Alloy development", img: heroImg },
  { name: "Characterization & Testing", eq: "SEM · CT scan · UTM · Fatigue rig", areas: "Metallurgy · NDE · Qualification", img: partImg },
];

const PROJECT_TAGS = ["All", "Government", "Industry", "Defence", "Healthcare", "Aerospace", "Automotive", "Energy"];

const PROJECTS = [
  { title: "Titanium Aerospace Bracket", tag: "Aerospace", partner: "HAL", status: "Active", img: partImg, desc: "Topology-optimized SLM component with 42% mass reduction, qualified to aerospace fatigue standards." },
  { title: "Patient-Specific Cranial Implants", tag: "Healthcare", partner: "AIIMS", status: "Clinical", img: labImg, desc: "PEEK cranioplasty implants produced from CT-derived geometry, with a 4-day turnaround." },
  { title: "WAAM Marine Propellers", tag: "Defence", partner: "DRDO", status: "Prototype", img: heroImg, desc: "Wire-arc additively manufactured propeller blades in duplex stainless for naval applications." },
  { title: "Rocket Engine Injector", tag: "Aerospace", partner: "ISRO", status: "Testing", img: partImg, desc: "Single-piece Inconel injector with internal cooling channels for cryogenic upper stages." },
  { title: "EV Battery Cooling Manifold", tag: "Automotive", partner: "Mahindra", status: "Pilot", img: powderImg, desc: "Aluminium LPBF manifold with conformal channels, cutting cell temperature variance by 30%." },
  { title: "Hydrogen Fuel-Cell Bipolar Plates", tag: "Energy", partner: "BHEL", status: "R&D", img: labImg, desc: "Ceramic-metal hybrid plates for next-generation stationary fuel cells." },
];

const PUBLICATIONS = [
  { year: 2025, journal: "Additive Manufacturing", title: "In-situ melt pool monitoring for defect-free LPBF of Ti-6Al-4V", author: "Rao, Iyer, Mehta et al." },
  { year: 2025, journal: "Materials & Design", title: "Topology optimization workflow for lightweight aerospace brackets", author: "Nair, Chatterjee et al." },
  { year: 2024, journal: "Journal of Manufacturing Processes", title: "Hybrid DED repair of Inconel 718 turbine components", author: "Kulkarni, Menon et al." },
  { year: 2024, journal: "Biofabrication", title: "PCL–hydroxyapatite scaffolds for load-bearing bone regeneration", author: "Shah, Verma et al." },
  { year: 2023, journal: "Composites Part B", title: "Fibre orientation control in continuous CFRP printing", author: "Ramesh, Bhattacharya et al." },
];

const PATENTS = [
  { no: "IN 512378-B", title: "Method for in-situ oxygen control in LPBF chambers", inv: "Dr. A. Rao et al.", status: "Granted" },
  { no: "IN 487921-A", title: "Multi-nozzle deposition head for ceramic slurries", inv: "Dr. P. Iyer et al.", status: "Granted" },
  { no: "PCT/IN2024/…", title: "Adaptive scan strategy for large-format DED", inv: "Dr. S. Menon et al.", status: "Pending" },
  { no: "IN 501234-A", title: "Recyclable support-material system for MJF", inv: "Dr. R. Nair et al.", status: "Granted" },
];

const PARTNERS = ["HAL", "DRDO", "ISRO", "BHEL", "BEL", "Siemens", "Bosch", "GE Aerospace", "Mahindra", "Tata", "L&T", "Boeing", "Airbus"];

const COURSES = [
  { title: "DfAM Professional Certification", duration: "6 weeks", level: "Advanced", audience: "Practicing engineers" },
  { title: "Metal AM Operator Programme", duration: "12 weeks", level: "Intermediate", audience: "Technicians" },
  { title: "Bioprinting Summer School", duration: "2 weeks", level: "Graduate", audience: "Researchers" },
  { title: "Faculty Development in AM", duration: "1 week", level: "Faculty", audience: "Academia" },
  { title: "Industrial Deep-Dive: LPBF", duration: "3 days", level: "Executive", audience: "Industry leaders" },
  { title: "Student Workshop Series", duration: "Weekend", level: "UG / PG", audience: "Students" },
];

const EVENTS = [
  { date: "12 SEP", title: "AMCoE Industry Day 2026", type: "Conference" },
  { date: "04 OCT", title: "Metal AM Hackathon", type: "Hackathon" },
  { date: "22 OCT", title: "Bioprinting Webinar Series", type: "Webinar" },
  { date: "18 NOV", title: "DfAM Masterclass", type: "Workshop" },
];

const NEWS = [
  { tag: "Announcement", title: "AMCoE awarded ₹120 Cr national grant for metal AM scale-up", date: "May 2026" },
  { tag: "Achievement", title: "First flight-qualified LPBF bracket delivered to HAL", date: "Apr 2026" },
  { tag: "Press", title: "Partnership with Siemens on digital-twin qualification", date: "Mar 2026" },
];

const CAREERS = [
  { role: "Senior Research Scientist — Metal AM", type: "Full-time" },
  { role: "Project Engineer — DED", type: "Full-time" },
  { role: "PhD Research Fellow — Bioprinting", type: "Fellowship" },
  { role: "Summer Internship — DfAM Software", type: "Internship" },
  { role: "Faculty Position — Advanced Manufacturing", type: "Faculty" },
];

const STATS = [
  { v: 240, s: "+", l: "Projects Completed" },
  { v: 85, s: "Cr", l: "Research Grants (₹)" },
  { v: 60, s: "+", l: "Industry Partners" },
  { v: 320, s: "+", l: "Research Papers" },
  { v: 48, s: "", l: "Patents Filed" },
  { v: 4200, s: "+", l: "Students Trained" },
];

/* ---------- Utility hooks/components ---------- */

function useInView<T extends Element>(opts: IntersectionObserverInit = { threshold: 0.2 }) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, opts);
    io.observe(el);
    return () => io.disconnect();
  }, [seen, opts]);
  return { ref, seen };
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, seen } = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, seen } = useInView<HTMLDivElement>({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-[var(--cyan)]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy md:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{intro}</p> : null}
    </div>
  );
}

/* ---------- Page ---------- */

function HomePage() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header scrolled={scrolled} menu={menu} setMenu={setMenu} />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Research />
        <Labs />
        <Projects />
        <Publications />
        <Patents />
        <Partners />
        <Courses />
        <Events />
        <News />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Header ---------- */

function Logo() {
  return (
    <Link to="/" className="group inline-flex items-center gap-3">
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-[var(--navy)] text-white shadow-elevate">
        <span className="absolute inset-0 opacity-70" style={{ background: "radial-gradient(circle at 30% 30%, var(--cyan), transparent 60%)" }} />
        <span className="relative font-display text-sm font-bold tracking-tight">AM</span>
        <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-[var(--ember)]" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-navy">AMCoE</span>
        <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Additive Mfg · CoE
        </span>
      </span>
    </Link>
  );
}

function Header({
  scrolled,
  menu,
  setMenu,
}: {
  scrolled: boolean;
  menu: boolean;
  setMenu: (v: boolean) => void;
}) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/5 bg-white/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-[var(--mist)] hover:text-navy"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[var(--navy-deep)] md:inline-flex"
          >
            Partner with us <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            aria-label={menu ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-navy lg:hidden"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menu ? (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav className="container-x flex flex-col py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-[var(--mist)]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenu(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2.5 text-sm font-medium text-white"
            >
              Partner with us <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 md:pt-28">
      <div className="hero-gradient absolute inset-0 -z-10" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="eyebrow text-[var(--cyan)]">
              <span className="h-px w-8 bg-[var(--cyan)]" />
              National Centre of Excellence
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
              Building India's Future in{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[var(--cyan)] via-white to-[var(--ember)] bg-clip-text text-transparent">
                  Additive Manufacturing
                </span>
                <svg
                  className="absolute -bottom-3 left-0 h-2 w-full"
                  viewBox="0 0 300 8"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2 6 Q 75 0 150 4 T 298 3"
                    stroke="url(#u)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="u" x1="0" x2="1">
                      <stop offset="0" stopColor="#00B5D8" />
                      <stop offset="1" stopColor="#F57C00" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
              AMCoE is a national Centre of Excellence dedicated to advanced additive
              manufacturing research, industrial innovation, product development, workforce
              training, and technology commercialization.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-glow transition-all hover:bg-[var(--ember)] hover:text-white"
              >
                Explore Research
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                Partner With Us
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                { k: "240+", v: "Projects" },
                { k: "60+", v: "Partners" },
                { k: "48", v: "Patents" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl font-semibold text-white">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-white/50">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={200}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-glow">
              <img
                src={heroImg}
                alt="Selective laser melting in action with sparks and laser beam"
                width={1920}
                height={1280}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[oklch(0.18_0.06_255)] to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Live process</p>
                  <p className="mt-1 font-display text-lg font-semibold">SLM · Ti-6Al-4V</p>
                </div>
                <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
                  1080 °C
                </div>
              </div>
            </div>
          </Reveal>
          <div className="float-slow absolute -left-8 top-14 hidden rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl md:block">
            <p className="text-[10px] uppercase tracking-widest text-white/60">Build rate</p>
            <p className="mt-1 font-display text-2xl font-semibold text-white">
              38<span className="text-sm text-white/60"> cm³/hr</span>
            </p>
          </div>
          <div className="float-slow absolute -right-6 bottom-16 hidden rounded-2xl border border-[var(--ember)]/30 bg-[var(--ember)]/10 p-4 backdrop-blur-xl md:block" style={{ animationDelay: "1.5s" }}>
            <p className="text-[10px] uppercase tracking-widest text-[var(--ember)]">Mass reduction</p>
            <p className="mt-1 font-display text-2xl font-semibold text-white">42%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee (partners) ---------- */

function Marquee() {
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <section aria-label="Industry partners" className="border-y border-black/5 bg-white py-8">
      <div className="container-x flex items-center gap-8 overflow-hidden">
        <p className="hidden shrink-0 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:block">
          Trusted collaborators
        </p>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex animate-[shimmer_40s_linear_infinite] gap-12 whitespace-nowrap">
            {items.map((p, i) => (
              <span
                key={i}
                className="font-display text-lg font-semibold tracking-wide text-foreground/40 transition-colors hover:text-navy"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes marq { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        [class*="animate-[shimmer"] { animation: marq 40s linear infinite; }
      `}</style>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  const cards = [
    { i: Target, t: "Mission", d: "Advance India's additive manufacturing capability through world-class research, industry translation and skilled talent." },
    { i: Rocket, t: "Vision", d: "A globally recognised, indigenous ecosystem where design freedom, sustainability and productivity converge." },
    { i: Award, t: "Why AMCoE", d: "National-scale infrastructure, deep industry partnerships and a research-first culture rooted in scientific rigour." },
  ];
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="About AMCoE"
            title="A research institute engineered for national impact."
            intro="Founded as a government–industry collaboration, AMCoE brings together academia, defence, aerospace and manufacturing leaders under one mission: make India a global hub for additive manufacturing."
          />
          <div className="mt-8 rounded-3xl border border-black/5 bg-[var(--mist)] p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--cyan)]">Director's Message</p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">
              &ldquo;Additive manufacturing is not a substitute technology — it is the next layer of
              industrial capability. AMCoE exists to make that capability sovereign, sustainable and
              accessible to every Indian manufacturer.&rdquo;
            </p>
            <p className="mt-4 text-sm font-medium text-navy">— Prof. A. Ramanathan, Director</p>
          </div>
        </div>
        <div className="grid gap-4 lg:col-span-7 lg:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-black/5 bg-white p-7 shadow-elevate transition-all hover:-translate-y-1 hover:border-[var(--cyan)]/30">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy)] text-white">
                  <c.i className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-navy">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={240}>
            <div className="rounded-3xl bg-[var(--navy)] p-7 text-white">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">Timeline</p>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  ["2016", "AMCoE established as national CoE"],
                  ["2019", "First metal LPBF lab commissioned"],
                  ["2022", "Bioprinting & ceramics divisions launched"],
                  ["2026", "Powder production plant online"],
                ].map(([y, e]) => (
                  <li key={y} className="flex gap-4">
                    <span className="w-12 shrink-0 font-display font-semibold text-[var(--cyan)]">{y}</span>
                    <span className="text-white/80">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */

function Stats() {
  return (
    <section aria-label="AMCoE by the numbers" className="relative overflow-hidden bg-[var(--navy)] py-20 text-white">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="container-x relative grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => (
          <div key={s.l}>
            <p className="font-display text-4xl font-semibold text-white md:text-5xl">
              <Counter to={s.v} suffix={s.s} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/60">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Research Divisions ---------- */

function Research() {
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Research Divisions"
            title="Ten focused divisions. One integrated research pipeline."
            intro="From polymer to metal, from design theory to shop-floor qualification — every layer of the AM value chain is under one roof."
          />
          <a href="#labs" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-[var(--cyan)]">
            See the labs <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.n} delay={(i % 5) * 60}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-black/5 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[var(--cyan)]/40 hover:shadow-elevate">
                <span className="absolute right-4 top-4 text-[11px] font-semibold tracking-widest text-foreground/25">
                  {d.n}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--mist)] text-navy transition-colors group-hover:bg-[var(--navy)] group-hover:text-white">
                  <d.i className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold leading-tight text-navy">{d.t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{d.d}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--cyan)] opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Labs ---------- */

function Labs() {
  const [active, setActive] = useState(0);
  const lab = LABS[active];
  return (
    <section id="labs" className="bg-[var(--mist)] py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Laboratories"
          title="Industrial-grade infrastructure for real-world research."
          intro="Explore our multi-material, multi-process facilities — from EOS and SLM Solutions systems to our custom SLS and powder production plant."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-2">
              {LABS.map((l, i) => (
                <button
                  key={l.name}
                  onClick={() => setActive(i)}
                  className={`group flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all ${
                    i === active
                      ? "border-[var(--navy)] bg-white shadow-elevate"
                      : "border-transparent bg-white/60 hover:bg-white"
                  }`}
                >
                  <div>
                    <p className={`font-display text-base font-semibold ${i === active ? "text-navy" : "text-foreground"}`}>
                      {l.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{l.areas}</p>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-all ${
                      i === active ? "text-[var(--cyan)] translate-x-0" : "text-foreground/30 -translate-x-1 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl bg-white shadow-elevate">
              <div className="relative aspect-[16/9]">
                <img
                  key={lab.img}
                  src={lab.img}
                  alt={lab.name}
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="h-full w-full animate-[fade-in_.5s_ease] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--navy)]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Facility</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{lab.name}</h3>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur hover:bg-white/25"
                  >
                    Book a tour <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <dl className="grid grid-cols-1 gap-6 p-8 md:grid-cols-3">
                <div>
                  <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">Equipment</dt>
                  <dd className="mt-2 text-sm font-medium text-navy">{lab.eq}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">Research areas</dt>
                  <dd className="mt-2 text-sm font-medium text-navy">{lab.areas}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">Applications</dt>
                  <dd className="mt-2 text-sm font-medium text-navy">
                    Aerospace · Medical · Defence · Energy
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */

function Projects() {
  const [tag, setTag] = useState("All");
  const filtered = useMemo(
    () => (tag === "All" ? PROJECTS : PROJECTS.filter((p) => p.tag === tag)),
    [tag],
  );
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Projects"
            title="Applied research, shipped to industry."
            intro="Flagship projects across defence, healthcare, aerospace and energy — delivered with our government and industry partners."
          />
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {PROJECT_TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                tag === t
                  ? "bg-[var(--navy)] text-white"
                  : "border border-black/10 bg-white text-foreground/70 hover:border-[var(--navy)] hover:text-navy"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-elevate transition-all hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-navy backdrop-blur">
                    {p.tag}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-[var(--ember)] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                    {p.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Partner</p>
                      <p className="text-sm font-semibold text-navy">{p.partner}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-foreground/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cyan)]" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Publications ---------- */

function Publications() {
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      PUBLICATIONS.filter(
        (p) =>
          !q ||
          [p.title, p.author, p.journal, String(p.year)]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase()),
      ),
    [q],
  );
  return (
    <section id="publications" className="bg-[var(--mist)] py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <SectionHeader
            eyebrow="Publications"
            title="Peer-reviewed research from AMCoE."
            intro="Search our catalogue of journal articles and conference papers spanning process science, materials and design."
          />
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title, author, journal, year…"
              className="h-12 w-full rounded-full border border-black/10 bg-white pl-11 pr-4 text-sm outline-none transition-all focus:border-[var(--cyan)] focus:ring-4 focus:ring-[var(--cyan)]/15"
              aria-label="Search publications"
            />
          </div>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl border border-black/5 bg-white shadow-elevate">
          <ul className="divide-y divide-black/5">
            {list.map((p) => (
              <li
                key={p.title}
                className="group grid gap-4 p-6 transition-colors hover:bg-[var(--mist)] md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-1">
                  <span className="inline-flex items-center rounded-md bg-[var(--navy)] px-2 py-1 font-display text-xs font-semibold text-white">
                    {p.year}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-base font-semibold text-navy">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.author} · <span className="italic">{p.journal}</span>
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold md:col-span-3 md:justify-end">
                  <a className="text-navy hover:text-[var(--cyan)]" href="#">
                    DOI
                  </a>
                  <a className="text-navy hover:text-[var(--cyan)]" href="#">
                    Abstract
                  </a>
                  <a
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--navy)] px-3 py-1.5 text-white hover:bg-[var(--navy-deep)]"
                    href="#"
                  >
                    PDF <FileText className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            ))}
            {list.length === 0 ? (
              <li className="p-10 text-center text-sm text-muted-foreground">No matches for "{q}".</li>
            ) : null}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Patents ---------- */

function Patents() {
  return (
    <section id="patents" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Patents"
          title="Sovereign IP, engineered at AMCoE."
          intro="A growing portfolio of granted and pending patents across processes, materials and machine architectures."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PATENTS.map((p, i) => (
            <Reveal key={p.no} delay={(i % 4) * 60}>
              <article className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-6 shadow-elevate transition-all hover:-translate-y-1 hover:border-[var(--ember)]/40">
                <div className="flex items-center justify-between">
                  <Shield className="h-5 w-5 text-[var(--cyan)]" />
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${
                      p.status === "Granted"
                        ? "bg-[var(--cyan)]/10 text-[var(--cyan)]"
                        : "bg-[var(--ember)]/10 text-[var(--ember)]"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {p.no}
                </p>
                <h3 className="mt-2 flex-1 font-display text-[15px] font-semibold leading-snug text-navy">
                  {p.title}
                </h3>
                <p className="mt-4 border-t border-black/5 pt-3 text-xs text-muted-foreground">
                  {p.inv}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Partners ---------- */

function Partners() {
  return (
    <section id="partners" className="bg-white py-20">
      <div className="container-x">
        <SectionHeader
          align="center"
          eyebrow="Industry Partners"
          title="Working shoulder-to-shoulder with India's flagship enterprises."
        />
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-black/5 bg-black/5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {PARTNERS.map((p) => (
            <div
              key={p}
              className="group grid aspect-[4/2] place-items-center bg-white transition-colors hover:bg-[var(--mist)]"
            >
              <span className="font-display text-lg font-bold tracking-tight text-navy/70 transition-all group-hover:text-navy">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Courses ---------- */

function Courses() {
  return (
    <section id="courses" className="bg-[var(--mist)] py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Courses & Training"
          title="Build the workforce that will run India's factories."
          intro="Programmes for engineers, technicians, faculty and students — from short executive briefings to multi-week professional certifications."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 60}>
              <article className="group flex h-full flex-col rounded-3xl bg-white p-7 shadow-elevate transition-all hover:-translate-y-1">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--navy)]/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-navy">
                  <GraduationCap className="h-3.5 w-3.5" /> {c.level}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">For {c.audience}</p>
                <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {c.duration}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy transition-colors group-hover:text-[var(--cyan)]"
                  >
                    Register <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Events ---------- */

function Events() {
  return (
    <section id="events" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Events"
            title="Upcoming workshops, conferences and hackathons."
            intro="Stay close to the community — join us in-person or online."
          />
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-1 rounded-full border border-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-[var(--navy)] hover:text-white"
          >
            View full calendar <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="flex flex-col divide-y divide-black/5 rounded-3xl border border-black/5 bg-white shadow-elevate lg:col-span-7">
          {EVENTS.map((e) => (
            <li
              key={e.title}
              className="group flex items-center gap-6 p-6 transition-colors hover:bg-[var(--mist)]"
            >
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[var(--navy)] text-center font-display text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[var(--cyan)]">
                    {e.date.split(" ")[1]}
                  </p>
                  <p className="text-lg font-bold leading-none">{e.date.split(" ")[0]}</p>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[11px] uppercase tracking-widest text-[var(--ember)]">{e.type}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-navy">{e.title}</h3>
              </div>
              <Calendar className="h-5 w-5 text-foreground/30 transition-colors group-hover:text-[var(--cyan)]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- News ---------- */

function News() {
  return (
    <section id="news" className="bg-[var(--mist)] py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow="News & Announcements" title="What's happening at AMCoE." />
          <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-[var(--cyan)]">
            All press releases <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {NEWS.map((n, i) => (
            <Reveal key={n.title} delay={i * 80}>
              <article className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow-elevate transition-all hover:-translate-y-1">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--cyan)]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--cyan)]">
                  <Newspaper className="h-3.5 w-3.5" /> {n.tag}
                </span>
                <h3 className="mt-6 flex-1 font-display text-lg font-semibold leading-snug text-navy">
                  {n.title}
                </h3>
                <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4">
                  <p className="text-xs text-muted-foreground">{n.date}</p>
                  <ArrowUpRight className="h-5 w-5 text-foreground/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cyan)]" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Careers ---------- */

function Careers() {
  return (
    <section id="careers" className="py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Careers"
            title="Do the deepest work of your career."
            intro="Join a multidisciplinary team of scientists, engineers and designers building sovereign manufacturing capability."
          />
          <div className="mt-8 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--ember)]/10 text-[var(--ember)]">
              <Users className="h-5 w-5" />
            </span>
            <p className="text-sm text-foreground/80">
              Open roles across research, engineering, fellowship and faculty tracks.
            </p>
          </div>
        </div>
        <ul className="flex flex-col divide-y divide-black/5 rounded-3xl border border-black/5 bg-white shadow-elevate lg:col-span-7">
          {CAREERS.map((c) => (
            <li key={c.role} className="group flex items-center gap-6 p-6 transition-colors hover:bg-[var(--mist)]">
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-widest text-[var(--cyan)]">{c.type}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-navy">{c.role}</h3>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-navy transition-colors group-hover:border-[var(--navy)] group-hover:bg-[var(--navy)] group-hover:text-white"
              >
                Apply <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--navy)] py-24 text-white md:py-32">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow text-[var(--cyan)]">
            <span className="h-px w-8 bg-[var(--cyan)]" /> Get in touch
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Let's build the next layer, together.
          </h2>
          <p className="mt-4 max-w-md text-white/70">
            Partner with AMCoE on research, product development, workforce training or shared
            infrastructure access.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 text-[var(--cyan)]" />
              <div>
                <dt className="text-white/50 text-xs uppercase tracking-widest">Address</dt>
                <dd className="mt-1 text-white/90">
                  AMCoE Campus, Advanced Manufacturing Block, Bengaluru — 560012, India
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-5 w-5 text-[var(--cyan)]" />
              <div>
                <dt className="text-white/50 text-xs uppercase tracking-widest">Email</dt>
                <dd className="mt-1">
                  <a className="hover:text-[var(--ember)]" href="mailto:contact@amcoe.in">
                    contact@amcoe.in
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-5 w-5 text-[var(--cyan)]" />
              <div>
                <dt className="text-white/50 text-xs uppercase tracking-widest">Phone</dt>
                <dd className="mt-1">+91 80 2293 0000</dd>
              </div>
            </div>
          </dl>
          <div className="mt-10 flex gap-3">
            <a
              aria-label="LinkedIn"
              href="#"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              aria-label="Twitter"
              href="#"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-white/10"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl lg:col-span-7"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full name" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Organisation" name="org" />
            <Field label="Interest area" name="interest" placeholder="e.g. Metal AM, Bioprinting" />
          </div>
          <div className="mt-5">
            <label className="text-[11px] uppercase tracking-widest text-white/60">Message</label>
            <textarea
              rows={5}
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-[var(--cyan)] focus:ring-4 focus:ring-[var(--cyan)]/20"
              placeholder="Tell us about your project or interest…"
            />
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-xs text-white/50">
              We respond within two business days.
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ember)] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-navy"
            >
              {sent ? "Message received" : "Send enquiry"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] uppercase tracking-widest text-white/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm text-white outline-none placeholder:text-white/40 focus:border-[var(--cyan)] focus:ring-4 focus:ring-[var(--cyan)]/20"
      />
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const cols = [
    {
      t: "Research",
      items: ["Divisions", "Labs", "Projects", "Publications", "Patents"],
    },
    { t: "Institute", items: ["About", "Leadership", "Careers", "News", "Events"] },
    { t: "Training", items: ["Courses", "Workshops", "Fellowships", "Faculty Programmes"] },
  ];
  return (
    <footer className="bg-[oklch(0.14_0.06_255)] text-white/80">
      <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            AMCoE — Additive Manufacturing Centre of Excellence. A national research institute
            advancing sovereign manufacturing capability for India.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5"
          >
            <input
              placeholder="Subscribe to our newsletter"
              className="flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40"
              aria-label="Email"
            />
            <button className="rounded-full bg-[var(--cyan)] px-4 py-2 text-xs font-semibold text-navy hover:bg-white">
              Subscribe
            </button>
          </form>
        </div>
        {cols.map((c) => (
          <div key={c.t} className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-widest text-white/40">{c.t}</p>
            <ul className="mt-5 space-y-3 text-sm">
              {c.items.map((i) => (
                <li key={i}>
                  <a className="text-white/70 hover:text-white" href="#">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-widest text-white/40">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>Bengaluru, India</li>
            <li>
              <a href="mailto:contact@amcoe.in" className="hover:text-white">contact@amcoe.in</a>
            </li>
            <li>+91 80 2293 0000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} AMCoE — Additive Manufacturing Centre of Excellence.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


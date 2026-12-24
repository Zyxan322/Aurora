import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Globe2,
  Award,
  Clock,
  Users,
  ChevronRight,
  ShieldCheck,
  MapPin,
  Quote,
  PenTool,
  Factory,
  Truck,
  CheckCircle2,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import logoFull from "@/assets/gst-logo.png";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectIllustration } from "@/components/ProjectIllustration";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import kafdImage from "@/assets/iking abdullah.jfif?url";
import neomImage from "@/assets/NEOM, Saudi Arabia.jpg?url";
import redSeaImage from "@/assets/Red Sea, Saudi Arabia.jfif?url";
import businessBayProjectImage from "@/assets/Business Bay Tower Façade.jfif?url";
import depaProjectImage from "@/assets/ongoing-projects/01-depa-red-sea.webp?url";
import apsalProjectImage from "@/assets/ongoing-projects/03-apsal-paul.webp?url";
import adexProjectImage from "@/assets/ongoing-projects/04-adex.webp?url";
import alghanimProjectImage from "@/assets/ongoing-projects/05-alghanim.webp?url";
import ahmadiahProjectImage from "@/assets/ongoing-projects/06-ahmadiah.webp?url";
import riyadhVillasProjectImage from "@/assets/ongoing-projects/07-riyadh-villas.webp?url";
import shapoorjiProjectImage from "@/assets/ongoing-projects/08-shapoorji.webp?url";
import bfgProjectImage from "@/assets/ongoing-projects/09-bfg.webp?url";
import { SectionEyebrow, SectionTitle } from "@/components/Section";
import { Tilt } from "@/components/Tilt";
import { SERVICES } from "@/data/services";
import { POSTS } from "@/data/blog";
import { STATS } from "@/data/stats";
import { openQuote } from "@/lib/quote";
import { ITServices } from "@/components/ITServices";
import { OdooFeatureEcosystem } from "@/components/OdooFeatureEcosystem";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GST Group — Engineering & Construction Powerhouse" },
      {
        name: "description",
        content:
          "GST Group transforms big designs into built realities — metal works, glass works, MEP, civil & engineering across Saudi Arabia, Dubai, Pakistan & the UK.",
      },
      { property: "og:title", content: "GST Group — The Glass Monolith" },
      {
        property: "og:description",
        content:
          "A multidisciplinary contracting powerhouse now expanding across Dubai and the wider UAE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const CLIENTS = [
  "Depa Arabia",
  "Red Sea Global",
  "Coastal Contracting",
  "Apsal Paul",
  "Shapoorji Pallonji",
  "DEPA Interiors",
  "Adex Contracting",
  "Alghanim International",
  "Ahmadiah Contracting",
  "Maramer",
  "MEFSCO",
  "ARASCO",
  "Saudi Ceramics",
  "Yamama Cement",
  "Riyadh Cement",
  "Unibeton",
];

const ONGOING_PROJECTS = [
  {
    number: "01",
    name: "Depa Arabia Contracting Co.",
    location: "Red Sea, Amaala & Shura Villa",
    img: depaProjectImage,
    services: [
      "Design, Supply & Installation of Heavy Steel Structure Works.",
      "Fabrication, Supply & Installation of Mock Up Structure @ HC1, HC2 & HE1.",
      "Infrastructure & Road Works, including Asphalt, Paver & Curb Stone Works, along with Plaster & Gypsum Works.",
      "Fabrication, Supply & Installation of Glass Partitions, Doors, Balustrades, Railings, Aluminum Structures & Façade Works.",
    ],
  },
  {
    number: "02",
    name: "Red Sea Global & Coastal Contracting Co.",
    location: "Red Sea Project",
    img: redSeaImage,
    services: [
      "Design, Supply & Installation of Heavy Steel Structure Works.",
      "Infrastructure & Road Works including Asphalt, Paver & Curb Stone Works.",
      "Fabrication, Supply & Installation of Glass Partitions, Doors, Balustrades & Railing Works.",
      "Design, Fabrication, Supply & Installation of Marble Framing Structure.",
      "Fabrication, Supply & Installation of Stainless Steel & Metal Trims, Secondary Steel Support Structures, Hydraulic Lifting Access Doors, Brass-Coated Gates, and Handrails.",
    ],
  },
  {
    number: "03",
    name: "Apsal Paul Contracting Company",
    location: "Riyad Bank, DNEC & SPPC",
    img: apsalProjectImage,
    services: [
      "Fabrication, Supply & Installation of Steel Structure @ Al Ula.",
      "Infrastructure & Road Works including Asphalt, Paver & Curb Stone Works.",
      "Fabrication, Supply & Installation of Glass Balustrade, Steel Structure & Structural Staircase @ Riyad Bank.",
      "Fabrication, Supply & Installation of Metal + Glass Works @ DNEC HQ.",
      "Fabrication, Supply & Installation of Glass Balustrade, Steel Structure, Structural Staircase & Metal + Glass Works @ SPPC HQ.",
    ],
  },
  {
    number: "04",
    name: "Adex Contracting, Maintenance, and Operation",
    img: adexProjectImage,
    services: [
      "Supply & Installation of Canopies, Skylights, Aluminum Frameworks, Glass Doors & Window Systems.",
      "Supply and installation of structural glazing and decorative glass works.",
      "Supply and installation of stainless steel and mild steel fabrication.",
    ],
  },
  {
    number: "05",
    name: "Alghanim International",
    img: alghanimProjectImage,
    services: [
      "Supply and installation of steel structures, platforms, supports and framing.",
      "Supply and installation of glass doors and window systems.",
      "Supply and installation of structural glazing and decorative glass works.",
      "Fabrication & Supply Steel Stiffener Columns and beams for masonry works.",
      "Fabrication and Supply of Protection Deck Platform.",
      "Fabrication and Supply of Working Deck Platform.",
    ],
  },
  {
    number: "06",
    name: "Ahmadiah Contracting & Trading Company",
    img: ahmadiahProjectImage,
    services: [
      "Supply and installation of steel structures, platforms, supports and framing.",
      "Supply and installation of glass doors and window systems.",
      "Supply and installation of structural glazing and decorative glass works.",
    ],
  },
  {
    number: "07",
    name: "Riyadh Villas Contracting Company",
    img: riyadhVillasProjectImage,
    services: [
      "Fabrication, Supply & Installation of Steel HandRailing Works.",
    ],
  },
  {
    number: "08",
    name: "Shapoorji Pallonji Mideast L.L.C",
    location: "Dubai & KSA Projects",
    img: shapoorjiProjectImage,
    services: [
      "Fabrication, Supply & Installation of Secondary Steel Works.",
      "Fabrication, Supply & Installation of Car Parking Shed.",
      "Fabrication, Supply & Installation of Cement Board Secondary Steel Supports.",
      "Fabrication, Supply & Installation of Steel Structure at Palm Jebel Ali Dubai.",
      "Design, Fabrication, Supply & Installation of Stainless Steel Garage Door Supports.",
    ],
  },
  {
    number: "09",
    name: "BFG International",
    location: "Bahrain Project",
    img: bfgProjectImage,
    services: [
      "Fabrication & Supply of Brackets for GRC Panels.",
      "Fabrication & Supply of HDG Mild Steel Outer and Inner Flanges.",
      "Fabrication & Supply of SS304 Stainless Steel Round Plates.",
    ],
  },
];

function Home() {
  return (
    <div className="min-h-screen relative">
      <Header />
      <Hero />
      <Projects />
      <ITServices />
      <Services />
      <Industries />
      <Process />
      <WhyUs />
      <OdooFeatureEcosystem />
      <Certifications />
      <Testimonials />
      <GlobalPresence />
      <Clients />
      <LatestInsights />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

const COMPANIES = [
  {
    name: "General Solutions Contracting Company",
    desc: "Turnkey Civil & Structural Engineering",
    tag: "500+ Delivered Projects",
  },
  {
    name: "Hulul Alkhalij Technical Services L.L.C",
    desc: "Gulf Technical & Civil Solutions",
    tag: "Dubai · ISO Certified",
  },
  {
    name: "General Solutions Trading Company (Private) Limited",
    desc: "Global Materials & Supply Chain",
    tag: "Import / Export Hub",
  },
  {
    name: "Bright Star Contracting Company (Private) Limited",
    desc: "Architectural Lighting & Design",
    tag: "Design Excellence",
  },
  {
    name: "Innovative Design And Engineering Consultancy Limited",
    desc: "Tech & Smart Systems Integration",
    tag: "AI & Smart Automation",
  },
  { name: "GST International", desc: "KSA", tag: "High-Voltage Engineering" },
  { name: "Signature Salon", desc: "Luxury Beauty & Spa Services", tag: "Hospitality & Wellness" },
  {
    name: "GST Star Technical Services LLC",
    desc: "Technical & Construction Solutions",
    tag: "Field Services & Support",
  },
];

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let x = 0;
    let y = 0;
    let scrollY = 0;
    let frame = 0;
    const render = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;
      hero.style.setProperty("--hero-background-y", `${scrollY * 0.2}px`);
      hero.style.setProperty("--hero-wordmark-x", `${x * 0.3}px`);
      hero.style.setProperty("--hero-wordmark-y", `${-scrollY * 0.1}px`);
      hero.style.setProperty("--hero-hub-x", `${x * 0.4}px`);
      hero.style.setProperty("--hero-hub-y", `${y * 0.4}px`);
    };
    const scheduleRender = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onMove = (e: MouseEvent) => {
      x = (e.clientX / window.innerWidth - 0.5) * 14;
      y = (e.clientY / window.innerHeight - 0.5) * 10;
      scheduleRender();
    };
    const onScroll = () => {
      scrollY = Math.min(window.scrollY, 600);
      scheduleRender();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[100svh] overflow-hidden pt-32 sm:pt-36 pb-16">
      <div
        className="absolute inset-0"
        style={{ transform: "translate3d(0,var(--hero-background-y, 0px),0)" }}
      >
        <ResponsiveImage
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80&auto=format&fit=crop"
          alt=""
          width={1920}
          height={1080}
          sizes="100vw"
          fetchPriority="high"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/25 to-transparent pointer-events-none" />
      </div>

      {/* Ghost wordmark behind the hub */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-28 sm:top-32 inset-x-0 text-center font-display font-extrabold uppercase select-none
                   text-[6.5vw] sm:text-[8vw] leading-[0.95] tracking-[0.02em] text-white/[0.05] overflow-hidden"
        style={{
          transform: "translate3d(var(--hero-wordmark-x, 0px),var(--hero-wordmark-y, 0px),0)",
        }}
      >
        GST Group
        <span className="block">of Companies</span>
      </div>

      <div className="relative mx-auto max-w-[1536px] px-3 sm:px-6 lg:px-8 xl:px-10 w-full">
        {/* Central hub */}
        <div className="relative flex flex-col items-center">
          <Tilt
            max={14}
            lift={14}
            glare={false}
            className="rounded-full"
            style={{ transform: "translate3d(var(--hero-hub-x, 0px),var(--hero-hub-y, 0px),0)" }}
          >
            <div className="relative w-[200px] h-[200px] sm:w-[215px] sm:h-[215px] rounded-full glass flex items-center justify-center overflow-hidden">
              <img
                src={logoFull}
                alt="GST Group"
                width={485}
                height={409}
                className="relative w-[72%] h-auto object-contain drop-shadow-[0_0_40px_oklch(1_0_0/0.25)] tilt-layer"
              />
            </div>
          </Tilt>

          <Tilt max={10} lift={6} glare={false} className="mt-6 rounded-full">
            <h1 className="inline-flex rounded-full glass px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/85">
              <span className="sr-only">
                GST Group — Engineering &amp; Construction Powerhouse ·{" "}
              </span>
              Group of Companies
            </h1>
          </Tilt>
        </div>

        {/* Subsidiary grid */}
        <div className="hero-company-grid mt-8 sm:mt-10 grid items-stretch">
          {COMPANIES.slice(0, 4).map((c, i) => (
            <Tilt key={c.name} max={12} lift={14} glare={false} className="h-full">
              <div
                className="hero-company-card group relative h-full rounded-2xl glass p-5 flex flex-col animate-rise"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="absolute top-4 right-4 w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-foreground/70 group-hover:text-white transition tilt-layer-sm">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-display text-[15px] leading-[1.3] font-semibold text-white pr-10 min-h-[58px] tracking-[-0.03em] tilt-layer">
                  {c.name}
                </h3>
                <p className="mt-3 text-[13px] leading-snug text-foreground/70 tilt-layer-sm">
                  {c.desc}
                </p>
                <div className="hairline mt-auto mb-3" />
                <div className="flex items-center justify-between text-xs tilt-layer-sm">
                  <span className="flex items-center gap-1.5 text-xs text-foreground/60">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    {c.tag}
                  </span>
                </div>
              </div>
            </Tilt>
          ))}
        </div>

        <div className="hero-company-grid mt-4 sm:mt-5 grid items-stretch">
          {COMPANIES.slice(4).map((c, i) => (
            <Tilt key={c.name} max={12} lift={14} glare={false} className="h-full">
              <div
                className="hero-company-card group relative h-full rounded-2xl glass p-5 flex flex-col animate-rise"
                style={{ animationDelay: `${(i + 4) * 60}ms` }}
              >
                <span className="absolute top-4 right-4 w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-foreground/70 group-hover:text-white transition tilt-layer-sm">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-display text-[15px] leading-[1.3] font-semibold text-white pr-10 min-h-[58px] tracking-[-0.03em] tilt-layer">
                  {c.name}
                </h3>
                <p className="mt-3 text-[13px] leading-snug text-foreground/70 tilt-layer-sm">
                  {c.desc}
                </p>
                <div className="hairline mt-auto mb-3" />
                <div className="flex items-center justify-between text-xs tilt-layer-sm">
                  <span className="flex items-center gap-1.5 text-xs text-foreground/60">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    {c.tag}
                  </span>
                </div>
              </div>
            </Tilt>
          ))}
        </div>

        {/* Primary CTAs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={openQuote} className="btn-glass cta-button hover-3d">
            <span>Get a Quote</span> <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 px-4 py-3 text-sm text-foreground/75 transition hover:text-white"
          >
            View our work <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="hero-stats-grid mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: STATS.projects, label: "Projects Delivered" },
            { value: STATS.offices, label: "Global Offices" },
            { value: STATS.professionals, label: "Skilled Professionals" },
            { value: STATS.years, label: "Years of Excellence" },
          ].map((item) => (
            <div
              key={item.label}
              className="hero-stat-card glass-strong rounded-2xl px-3 py-3 sm:px-5 sm:py-4 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl text-metallic leading-none tilt-layer">
                {item.value}
              </div>
              <div className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.16em] text-foreground/60">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-foreground/55">
          {[
            { Icon: Award, label: "ISO 9001 · 14001 · 45001" },
            { Icon: Clock, label: `${STATS.years} years of excellence` },
            { Icon: Globe2, label: `${STATS.offices} global offices` },
          ].map(({ Icon, label }) => (
            <div
              key={label}
              className="hover-3d rounded-full glass px-4 py-2 flex items-center gap-2"
            >
              <Icon className="w-4 h-4 text-primary" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="light-band relative py-24 sm:py-32 px-3 sm:px-6 lg:px-8 xl:px-10"
    >
      <div className="mx-auto max-w-[1536px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-xl">
            <SectionEyebrow>Our Expertise</SectionEyebrow>
            <SectionTitle>
              Specialized
              <br />
              Services
            </SectionTitle>
          </div>
          <p className="text-foreground/70 max-w-md">
            Eleven integrated disciplines — engineered, fabricated and delivered under one roof.
            Precision craftsmanship at every interface.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SERVICES.map((s) => (
            <Tilt key={s.slug} className="rounded-2xl glass overflow-hidden">
              <Link to="/services/$slug" params={{ slug: s.slug }} className="group block h-full">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <ResponsiveImage
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 img-scrim" />
                  <div className="on-dark absolute top-4 left-4 w-10 h-10 rounded-xl glass-strong grid place-items-center tilt-layer-sm">
                    <s.icon className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="p-5 space-y-2 tilt-layer-sm">
                  <h3 className="font-display text-lg text-white">{s.title}</h3>
                  <p className="text-xs text-foreground/65 leading-relaxed line-clamp-3">
                    {s.desc}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition">
                    Explore <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const dragRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStartRef.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragRef.current) return;
    const distance = Math.max(-window.innerWidth * 0.35, Math.min(window.innerWidth * 0.35, event.clientX - dragStartRef.current));
    dragRef.current.style.transition = "none";
    dragRef.current.style.transform = `translate3d(${distance}px, 0, 0)`;
  };

  const finishPointerDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (dragRef.current) {
      dragRef.current.style.transition = "transform 420ms var(--transition-glass)";
      dragRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    setIsDragging(false);
  };

  const ProjectCard = ({ project, copy = false }: { project: (typeof ONGOING_PROJECTS)[number]; copy?: boolean }) => (
    <article
      className="ongoing-project-card group"
      aria-hidden={copy || undefined}
    >
      <div className="ongoing-project-card__media">
        {project.img ? (
          <ResponsiveImage
            src={project.img}
            alt=""
            loading="lazy"
            sizes="(min-width: 1280px) 390px, (min-width: 768px) 350px, 300px"
            className="ongoing-project-card__image"
          />
        ) : (
          <ProjectIllustration />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080a0f]/85 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="ongoing-project-card__number">{project.number}</span>
        </div>
      </div>
      <div className="ongoing-project-card__body">
        {project.location && (
          <div className="ongoing-project-card__location">
            <MapPin className="h-3 w-3" />
            <span>{project.location}</span>
          </div>
        )}
        <h3>{project.name}</h3>
        <div className="ongoing-project-card__divider" />
        <div className="ongoing-project-card__services" tabIndex={copy ? -1 : 0}>
          {project.services.map((service) => (
            <div key={service}>
              <CheckCircle2 aria-hidden="true" />
              <span>{service}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );

  return (
    <section className="relative py-24 sm:py-32 px-3 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1536px] relative">
        <div className="text-center space-y-3 mb-14">
          <SectionEyebrow>Our Portfolio</SectionEyebrow>
          <SectionTitle>Ongoing Projects</SectionTitle>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            At GST International, we continue to expand our portfolio with several key projects currently under execution across the Kingdom. Each ongoing project reflects our dedication to quality, innovation, and timely delivery, combining strong engineering expertise with on-site precision. With every milestone, we move closer to shaping sustainable and high-performing developments for our valued clients.
          </p>
        </div>

        <div
          className="ongoing-marquee"
          role="region"
          aria-label="Ongoing projects"
        >
          <div
            ref={dragRef}
            className={`ongoing-drag${isDragging ? " is-dragging" : ""}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
          >
            <div className="ongoing-track">
              <div className="ongoing-track__group">
                {ONGOING_PROJECTS.map((project) => (
                  <ProjectCard key={`original-${project.number}`} project={project} />
                ))}
              </div>
              <div className="ongoing-track__group" aria-hidden="true">
                {ONGOING_PROJECTS.map((project) => (
                  <ProjectCard key={`copy-${project.number}`} project={project} copy />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      icon: PenTool,
      n: "01",
      t: "Design & Engineer",
      d: "Concept studies, BIM coordination, shop drawings and value engineering before a single bolt is cut.",
    },
    {
      icon: Factory,
      n: "02",
      t: "Fabricate",
      d: "In-house steel, aluminum and glass fabrication under strict QA/QC with full material traceability.",
    },
    {
      icon: Truck,
      n: "03",
      t: "Install",
      d: "Certified site crews, method statements and HSE-led installation on live construction programmes.",
    },
    {
      icon: ShieldCheck,
      n: "04",
      t: "Handover & Care",
      d: "Testing, commissioning, snag-free handover and long-term maintenance support.",
    },
  ];
  return (
    <section className="light-band relative py-24 sm:py-32 px-3 sm:px-6 lg:px-8 xl:px-10">
      <div className="mx-auto max-w-[1536px]">
        <div className="text-center space-y-3 mb-14">
          <SectionEyebrow>How We Work</SectionEyebrow>
          <SectionTitle>
            From drawing board
            <br />
            to handover
          </SectionTitle>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <Tilt key={s.n} className="glass rounded-2xl">
              <div className="p-4 sm:p-7 space-y-4 h-full">
                <div className="flex items-center justify-between tilt-layer-sm">
                  <div className="w-11 h-11 rounded-xl glass-strong grid place-items-center text-white">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-3xl text-white/15">{s.n}</span>
                </div>
                <h3 className="font-display text-lg text-white">{s.t}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{s.d}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { c: "ISO 9001:2015", d: "Quality Management" },
    { c: "ISO 14001:2015", d: "Environmental Management" },
    { c: "ISO 45001:2018", d: "Occupational Health & Safety" },
    { c: "Saudi Building Code", d: "Full compliance" },
  ];
  return (
    <section className="light-band relative px-3 sm:px-6 lg:px-8 xl:px-10 py-20">
      <div className="mx-auto max-w-[1536px]">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Accredited</SectionEyebrow>
          <SectionTitle>Certifications & Standards</SectionTitle>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((x) => (
            <Tilt key={x.c} max={9} className="glass rounded-2xl">
              <div className="p-4 sm:p-7 text-center space-y-2 h-full">
                <Award className="w-7 h-7 mx-auto text-primary tilt-layer-sm" />
                <div className="font-display text-white text-lg">{x.c}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-foreground/55">{x.d}</div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      q: "GST delivered our façade package ahead of programme and with zero snags at handover. Exceptional coordination.",
      n: "Project Director",
      c: "Red Sea Global",
    },
    {
      q: "Their in-house fabrication meant fewer interfaces and faster decisions. A genuinely integrated contractor.",
      n: "Construction Manager",
      c: "Shapoorji Pallonji",
    },
    {
      q: "Safety culture and quality documentation were best-in-class throughout our industrial expansion.",
      n: "Head of Projects",
      c: "SABIC Jubail",
    },
  ];
  return (
    <section className="relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28">
      <div className="mx-auto max-w-[1536px]">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Client Voices</SectionEyebrow>
          <SectionTitle>What partners say</SectionTitle>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {quotes.map((t) => (
            <Tilt key={t.c} className="glass rounded-2xl">
              <div className="p-4 sm:p-8 space-y-5 h-full">
                <Quote className="w-7 h-7 text-white/25 tilt-layer-sm" />
                <p className="text-sm text-foreground/80 leading-relaxed">"{t.q}"</p>
                <div className="hairline" />
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-display text-sm">{t.n}</div>
                    <div className="text-xs text-foreground/55">{t.c}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current text-primary" />
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlobalPresence() {
  const offices = [
    {
      city: "Riyadh",
      country: "Saudi Arabia",
      tag: "Headquarters",
      img: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=1000&q=80",
    },
    {
      city: "Dubai",
      country: "United Arab Emirates",
      tag: "Newly Opened",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000&q=80",
    },
    {
      city: "Lahore",
      country: "Pakistan",
      tag: "Engineering Hub",
      img: "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1000&q=80",
    },
    {
      city: "Gujranwala",
      country: "Pakistan",
      tag: "Master City Office",
      img: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?w=1000&q=80",
    },
    {
      city: "London",
      country: "United Kingdom",
      tag: "Commercial Office",
      img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1000&q=80",
    },
  ];
  return (
    <section className="light-band relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1536px] relative">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Global Footprint</SectionEyebrow>
          <SectionTitle>Five offices. One standard.</SectionTitle>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {offices.map((o) => (
            <Tilt key={o.city} className="rounded-2xl glass overflow-hidden">
              <div className="relative aspect-[3/4] group">
                <ResponsiveImage
                  src={o.img}
                  alt={`${o.city} office`}
                  loading="lazy"
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 img-scrim" />
                <div className="on-dark absolute inset-x-0 bottom-0 p-5 tilt-layer">
                  <div className="text-xs uppercase tracking-[0.25em] text-primary flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" /> {o.tag}
                  </div>
                  <div className="font-display text-xl text-white mt-1">{o.city}</div>
                  <div className="text-xs text-foreground/60">{o.country}</div>
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="text-center space-y-3 mb-12 px-3 sm:px-6 lg:px-8 xl:px-10">
        <SectionEyebrow>Trusted Partners</SectionEyebrow>
        <SectionTitle>Major Clients</SectionTitle>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-3 animate-marquee w-max">
          {row.map((c, i) => (
            <div
              key={i}
              className="glass rounded-full px-6 py-3 text-sm text-foreground/80 whitespace-nowrap hover-3d"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative px-3 sm:px-6 lg:px-8 xl:px-10 py-20">
      <Tilt
        max={5}
        lift={4}
        className="mx-auto max-w-[1536px] glass-strong rounded-3xl overflow-hidden"
      >
        <div className="p-5 sm:p-10 md:p-16 text-center relative">
          <div className="relative space-y-6 tilt-layer-sm">
            <SectionEyebrow>Let's Build</SectionEyebrow>
            <h2 className="font-display text-4xl md:text-5xl text-metallic max-w-2xl mx-auto">
              Have a project in mind? Let's engineer it together.
            </h2>
            <p className="text-foreground/70 max-w-xl mx-auto">
              Talk to our engineers about your next milestone — design, build or fitout — in Riyadh,
              Dubai, Lahore or London.
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              <Link to="/contact" className="btn-glass cta-button">
                <span>Start a Project</span> <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:sales@gstsaudi.com"
                className="inline-flex items-center px-4 py-3 text-sm text-foreground/75 transition hover:text-white"
              >
                sales@gstsaudi.com
              </a>
            </div>
          </div>
        </div>
      </Tilt>
    </section>
  );
}

const INDUSTRIES = [
  {
    name: "Commercial & High-Rise",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=80",
  },
  {
    name: "Hospitality & Retail",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=80",
  },
  {
    name: "Industrial & Energy",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80",
  },
  {
    name: "Healthcare & Education",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=80",
  },
  {
    name: "Residential Communities",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80",
  },
  {
    name: "Infrastructure",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1000&q=80",
  },
];

function Industries() {
  return (
    <section className="light-band relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1536px] relative">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Sectors We Serve</SectionEyebrow>
          <SectionTitle>Industries in our portfolio</SectionTitle>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INDUSTRIES.map((it) => (
            <Tilt key={it.name} className="rounded-2xl glass overflow-hidden">
              <div className="relative h-56 group">
                <ResponsiveImage
                  src={it.img}
                  alt={it.name}
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 img-scrim" />
                <div className="on-dark absolute inset-x-0 bottom-0 p-5 tilt-layer">
                  <div className="font-display text-lg text-white">{it.name}</div>
                </div>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  {
    icon: ShieldCheck,
    t: "HSE First",
    d: "Zero-harm culture with documented method statements and daily toolbox talks on every site.",
  },
  {
    icon: Factory,
    t: "In-house Fabrication",
    d: "Our own metal and glass workshops keep quality, cost and delivery under one roof.",
  },
  {
    icon: Clock,
    t: "On-time Delivery",
    d: "Programme-driven planning with weekly look-aheads and transparent client reporting.",
  },
  {
    icon: Users,
    t: `${STATS.professionals} Specialists`,
    d: "Engineers, fabricators, MEP technicians and project managers across four countries.",
  },
];

function WhyUs() {
  return (
    <section className="relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1536px] relative">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Why GST Group</SectionEyebrow>
          <SectionTitle>Built on discipline, not promises</SectionTitle>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY.map((w) => (
            <Tilt key={w.t} className="rounded-2xl glass p-6 h-full">
              <div className="space-y-3 tilt-layer-sm">
                <w.icon className="w-6 h-6 text-primary" />
                <div className="font-display text-lg text-white">{w.t}</div>
                <p className="text-sm text-foreground/60 leading-relaxed">{w.d}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestInsights() {
  const posts = POSTS.slice(0, 3);
  return (
    <section className="relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1536px] relative">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <SectionEyebrow>Newsroom</SectionEyebrow>
            <SectionTitle>Latest insights</SectionTitle>
          </div>
          <Link
            to="/blog"
            className="glass rounded-full px-5 py-2.5 text-sm text-white inline-flex items-center gap-2 hover-3d"
          >
            All articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {posts.map((p) => (
            <Tilt key={p.slug} className="rounded-2xl glass overflow-hidden h-full">
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="block h-full group">
                <div className="relative h-44 overflow-hidden">
                  <ResponsiveImage
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                </div>
                <div className="p-6 space-y-2 tilt-layer-sm">
                  <div className="text-xs uppercase tracking-[0.25em] text-primary">
                    {p.category}
                  </div>
                  <div className="font-display text-base text-white leading-snug">{p.title}</div>
                  <p className="text-sm text-foreground/60 line-clamp-2">{p.excerpt}</p>
                  <div className="text-xs text-foreground/60 pt-1">
                    {p.date} · {p.readTime}
                  </div>
                </div>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Which countries does GST Group operate in?",
    a: "Saudi Arabia (Riyadh HQ), the UAE (Dubai), Pakistan (Lahore and Gujranwala Master City) and the United Kingdom.",
  },
  {
    q: "Do you handle design as well as execution?",
    a: "Yes. Our consultancy arm produces shop drawings, structural calculations and 3D coordination before fabrication begins.",
  },
  {
    q: "Are your works ISO certified?",
    a: "Our quality, environmental and occupational-health systems follow ISO 9001, ISO 14001 and ISO 45001 frameworks.",
  },
  {
    q: "How quickly can you mobilise on a new project?",
    a: "Typical mobilisation for a Gulf project is two to three weeks from award, subject to scope and permits.",
  },
];

function FAQ() {
  return (
    <section className="relative px-3 sm:px-6 lg:px-8 xl:px-10 py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-4xl relative">
        <div className="text-center space-y-3 mb-12">
          <SectionEyebrow>Questions</SectionEyebrow>
          <SectionTitle>Frequently asked</SectionTitle>
        </div>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <Tilt key={f.q} max={4} lift={3} className="rounded-2xl glass p-6">
              <div className="space-y-2 tilt-layer-sm">
                <div className="font-display text-base text-white flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" /> {f.q}
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed pl-6">{f.a}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

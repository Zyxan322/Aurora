import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero, SectionEyebrow, SectionTitle } from "@/components/Section";
import { Tilt } from "@/components/Tilt";
import { WorldMap } from "@/components/WorldMap";
import { useEffect } from "react";
import { LEADERSHIP } from "@/data/leadership";

import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Shield,
  Sparkles,
  Handshake,
  ScrollText,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GST Group — 25+ Years of Engineering Excellence" },
      {
        name: "description",
        content:
          "Founded in 2000, GST Group is a multidisciplinary contracting powerhouse delivering precision-built projects across KSA, UAE, Pakistan & UK.",
      },
      { property: "og:title", content: "About GST Group" },
      {
        property: "og:description",
        content: "A trusted name in construction and engineering across the Kingdom and beyond.",
      },
    ],
  }),
  component: About,
});

const VALUES = [
  {
    icon: Shield,
    title: "Integrity in Every Build",
    desc: "We honor commitments and uphold transparency from blueprint to completion.",
  },
  {
    icon: Sparkles,
    title: "Excellence as Standard",
    desc: "Quality is our foundation — perfection in craftsmanship, safety & precision.",
  },
  {
    icon: ScrollText,
    title: "Innovation that Endures",
    desc: "We embrace new technologies and methods that redefine performance.",
  },
  {
    icon: Handshake,
    title: "Partnership & Collaboration",
    desc: "Strength in teamwork — clients, consultants, and our people together.",
  },
  {
    icon: Heart,
    title: "Safety & Sustainability",
    desc: "We build responsibly — protecting people, clients and the environment.",
  },
  {
    icon: Target,
    title: "Trust Built Over Time",
    desc: "Reliable delivery, ethical practice, lasting client satisfaction.",
  },
];

function About() {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-leadership-card]");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target as HTMLElement;
          card.classList.add("is-visible");
          observer.unobserve(card);
        });
      },
      { threshold: 0.18 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <PageHero
        eyebrow="About Us"
        title={
          <>
            A multidisciplinary <br />
            contracting powerhouse.
          </>
        }
        subtitle="Established in 2000, GST Group has grown into one of the region's most trusted names in construction and engineering — delivering excellence across borders."
      />

      <section className="light-band px-3 sm:px-6 lg:px-8 xl:px-10 py-20">
        <div className="mx-auto max-w-[1536px] text-center space-y-3 mb-12">
          <SectionEyebrow>Global Footprint</SectionEyebrow>
          <SectionTitle>Where in the world we build</SectionTitle>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Four home markets — Pakistan, Saudi Arabia, the UAE and the United Kingdom — one
            integrated delivery team.
          </p>
        </div>
        <div className="dark-surface mx-auto max-w-[1536px] rounded-3xl">
          <WorldMap />
        </div>
      </section>

      <section className="px-3 sm:px-6 lg:px-8 xl:px-10 pb-20">
        <div className="mx-auto max-w-[1536px] grid md:grid-cols-2 gap-6">
          <Tilt
            max={7}
            className="glass-strong rounded-3xl p-5 sm:p-8 lg:p-10 space-y-4 relative overflow-hidden"
          >
            <Eye className="w-7 h-7 text-primary" />
            <h3 className="font-display text-2xl text-white">Our Vision</h3>
            <p className="text-foreground/70 text-sm leading-relaxed">
              To redefine excellence in construction and engineering across the Middle East —
              delivering innovative, precision-built solutions that inspire confidence, shape
              skylines and set new industry benchmarks.
            </p>
          </Tilt>
          <Tilt
            max={7}
            className="glass-strong rounded-3xl p-5 sm:p-8 lg:p-10 space-y-4 relative overflow-hidden"
          >
            <Target className="w-7 h-7 text-primary" />
            <h3 className="font-display text-2xl text-white">Our Mission</h3>
            <p className="text-foreground/70 text-sm leading-relaxed">
              To build enduring value for clients, partners and communities by delivering superior
              engineering, construction and fabrication solutions that combine innovation,
              craftsmanship and integrity.
            </p>
          </Tilt>
        </div>
      </section>

      <section className="light-band px-3 sm:px-6 lg:px-8 xl:px-10 py-20">
        <div className="mx-auto max-w-[1536px] text-center space-y-3 mb-12">
          <SectionEyebrow>Core Values</SectionEyebrow>
          <SectionTitle>Principles that guide every build</SectionTitle>
        </div>
        <div className="mx-auto max-w-[1536px] grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VALUES.map((v) => (
            <Tilt key={v.title} className="glass rounded-2xl">
              <div className="p-4 sm:p-6 space-y-3 h-full">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/20 grid place-items-center text-primary tilt-layer-sm">
                  <v.icon className="w-5 h-5" />
                </div>
                <h4 className="font-display text-white">{v.title}</h4>
                <p className="text-sm text-foreground/65">{v.desc}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="leadership-section" aria-labelledby="leadership-heading">
        <div className="leadership-shell">
          <h2 id="leadership-heading" className="leadership-heading">Leadership Messages</h2>
          <div className="leadership-grid">
            {LEADERSHIP.map((leader, index) => (
              <article
                key={leader.title}
                className="leadership-card"
                data-leadership-card
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <figure className="leadership-avatar">
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    width={leader.imageWidth}
                    height={leader.imageHeight}
                    loading="lazy"
                    style={{
                      objectPosition: leader.imagePosition,
                      transform: `scale(${leader.imageScale})`,
                    }}
                  />
                </figure>
                <blockquote className="leadership-message">
                  {leader.message.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </blockquote>
                <figcaption className="leadership-caption">
                  <strong>{leader.name}</strong>
                  <span>{leader.title}</span>
                </figcaption>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 sm:px-6 lg:px-8 xl:px-10 pt-10 pb-24">
        <div className="mx-auto max-w-[1536px] text-center glass-strong rounded-3xl p-5 sm:p-8 lg:p-12 space-y-5">
          <SectionTitle>Build with us</SectionTitle>
          <p className="text-foreground/70 max-w-xl mx-auto">
            From concept to completion, we are ready to engineer your next milestone.
          </p>
          <Link to="/contact" className="btn-glass cta-button inline-flex">
            <span>Get in touch</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

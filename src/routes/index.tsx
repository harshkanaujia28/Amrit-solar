import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Calculator, ShieldCheck, Sun, Zap, BadgeIndianRupee, Star,
  Home as HomeIcon, Building2, Factory, Wrench, Gauge, Sparkles,
  Check, PiggyBank, Leaf, TrendingUp,
} from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/hero-solar.jpg";
import aboutImg from "@/assets/about-team.jpg";
import p1 from "@/assets/project-residential.jpg";
import p2 from "@/assets/project-commercial.jpg";
import p3 from "@/assets/project-industrial.jpg";
import p4 from "@/assets/project-close.jpg";
import p5 from "@/assets/project-villa.jpg";
import p6 from "@/assets/project-school.jpg";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBanner } from "@/components/CtaBanner";
import {
  heroCards, partners, stats, subsidyTiers, subsidyTimeline,
  services, whyUs, benefits, process, testimonials, faqs, site,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amrit Solar Solutions — Rooftop Solar & PM Surya Ghar Subsidy | Gorakhpur" },
      { name: "description", content: "Government-approved rooftop solar installation, PM Surya Ghar subsidy assistance, net metering and lifetime service in Gorakhpur, UP." },
      { property: "og:title", content: "Amrit Solar Solutions — Rooftop Solar in Gorakhpur" },
      { property: "og:description", content: "Save up to 90% on electricity bills with government-subsidised rooftop solar." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const iconMap = {
  Home: HomeIcon, Building2, Factory, Wrench, Gauge, Sparkles,
  PiggyBank, Leaf, TrendingUp, ShieldCheck, BadgeIndianRupee,
} as const;

function Home() {
  return (
    <>
      <Hero />
      <TrustSection />
      <AboutSection />
      <SubsidySection />
      <ServicesSection />
      <WhyChooseUs />
      <BenefitsSection />
      <ProjectsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="hero-sun relative overflow-hidden pt-32 md:pt-40 pb-16">
      <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-soft text-secondary text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> Government Approved Solar Solution
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Power Your Home <br />
            With Affordable <br />
            <span className="text-gradient-brand" style={{ backgroundImage: "linear-gradient(135deg, var(--color-secondary), color-mix(in oklab, var(--color-secondary) 60%, var(--color-primary)))" }}>
              Solar Energy
            </span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl">
            Amrit Solar Solutions provides rooftop solar installation, subsidy assistance, net metering,
            maintenance and complete solar solutions for homes, businesses and industries.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full gradient-brand text-white font-semibold shadow-glow hover:translate-y-[-2px] transition">
              Get Free Site Visit <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#calculator" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-primary font-semibold border border-border shadow-soft hover:bg-primary-soft transition">
              <Calculator className="h-4 w-4" /> Calculate Savings
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
              <span className="ml-1 font-semibold text-foreground">4.9/5</span>
            </div>
            <span>500+ installations · Gorakhpur & nearby</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[36px] bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative rounded-3xl overflow-hidden shadow-glow ring-1 ring-black/5">
            <img
              src={heroImg}
              alt="Modern rooftop solar installation with golden sunlight"
              width={1536}
              height={1280}
              className="w-full h-[420px] md:h-[520px] object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-6 -left-4 md:-left-8 glass rounded-2xl px-4 py-3 shadow-soft flex items-center gap-3"
          >
            <div className="h-10 w-10 rounded-xl gradient-brand grid place-items-center text-white">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg. monthly savings</p>
              <p className="text-lg font-bold text-foreground">₹4,200</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-soft flex items-center gap-3"
          >
            <div className="h-10 w-10 rounded-xl bg-secondary grid place-items-center text-white">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">PM Surya Ghar</p>
              <p className="text-sm font-bold text-foreground">Up to ₹78,000</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="container-x mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {heroCards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group p-5 rounded-2xl bg-white border border-border shadow-card hover:shadow-glow hover:-translate-y-1 transition"
          >
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-xl bg-secondary/10 text-secondary grid place-items-center">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="font-semibold text-foreground">{c.title}</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Partnerships"
        title={<>Trusted Brands & <span className="text-gradient-brand">Government Scheme Support</span></>}
        subtitle="We work with the best panel manufacturers and government energy programs."
      />
      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {partners.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="h-24 rounded-2xl bg-surface border border-border grid place-items-center px-3 text-center hover:shadow-card transition"
          >
            <span className="text-[13px] font-semibold text-foreground/80">{p}</span>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        Brand names shown for compatibility and scheme reference only. No endorsement implied.
      </p>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="container-x mt-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" aria-hidden />
          <img
            src={aboutImg}
            alt="Amrit Solar technicians installing panels"
            width={1280}
            height={1280}
            loading="lazy"
            className="relative rounded-3xl w-full aspect-square object-cover shadow-glow ring-1 ring-black/5"
          />
          <div className="absolute bottom-6 right-6 glass rounded-2xl px-5 py-4 shadow-soft">
            <p className="text-3xl font-bold text-gradient-brand">5+</p>
            <p className="text-xs text-muted-foreground">Years Experience</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-soft text-secondary text-xs font-semibold uppercase tracking-wider">About Us</span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Your Trusted Solar Partner<br /> in <span className="text-gradient-brand">Gorakhpur</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Founded by Amrit Chaubey, Amrit Solar Solutions has delivered hundreds of rooftop solar
            systems across Gorakhpur and eastern Uttar Pradesh. From free site visits and subsidy
            paperwork to installation, net metering and lifetime service — we handle everything
            in-house so you deal with one accountable team.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-5 rounded-2xl bg-surface border border-border"
              >
                <p className="text-3xl md:text-4xl font-bold text-gradient-brand">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full gradient-brand text-white font-semibold shadow-glow hover:translate-y-[-2px] transition">
              Know More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SubsidySection() {
  return (
    <section id="calculator" className="container-x mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-surface border border-border p-8 md:p-14 shadow-card"
      >
        <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-semibold">
            <BadgeIndianRupee className="h-3.5 w-3.5" /> Government Scheme
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
            PM Surya Ghar <span className="text-gradient-brand">Muft Bijli Yojana</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We help customers apply for the central government subsidy and complete all documentation —
            portal registration, DISCOM approval, inspection and subsidy disbursal.
          </p>
        </div>

        <div className="relative mt-10 grid gap-4 md:grid-cols-3">
          {subsidyTiers.map((t, i) => (
            <motion.div
              key={t.size}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-white p-6 shadow-card border border-border hover:shadow-glow hover:-translate-y-1 transition"
            >
              <p className="text-sm font-semibold text-secondary">{t.size} System</p>
              <p className="mt-2 text-3xl md:text-4xl font-bold text-primary">{t.amount}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative mt-12">
          <h3 className="text-lg font-semibold mb-6">How the process works</h3>
          <div className="flex flex-wrap items-center gap-3">
            {subsidyTimeline.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="px-4 py-2.5 rounded-full bg-white border border-border shadow-card text-sm font-semibold"
                >
                  <span className="inline-block h-6 w-6 rounded-full gradient-brand text-white text-xs grid place-items-center mr-2">{i + 1}</span>
                  {step}
                </motion.div>
                {i < subsidyTimeline.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground hidden sm:block" />}
              </div>
            ))}
          </div>
        </div>

        <p className="relative mt-8 text-xs text-muted-foreground italic">
          Subsidy amount is subject to current Government of India guidelines and eligibility.
        </p>
      </motion.div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Services"
        title={<>Complete Solar Solutions <span className="text-gradient-brand">Under One Roof</span></>}
        subtitle="From free consultation to lifetime service — we handle every step."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Sparkles;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative p-7 rounded-3xl bg-white border border-border shadow-card hover:shadow-glow hover:-translate-y-1 transition overflow-hidden"
            >
              <div aria-hidden className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition" />
              <div className="relative h-14 w-14 rounded-2xl gradient-brand grid place-items-center text-white shadow-soft group-hover:scale-110 transition">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <Link to="/services" className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="container-x mt-24">
      <div className="rounded-3xl gradient-brand text-white p-10 md:p-16 shadow-glow relative overflow-hidden">
        <div aria-hidden className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />
        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold uppercase tracking-wider">Why choose us</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
              Everything you need for a<br /> hassle-free solar journey.
            </h2>
            <p className="mt-4 text-white/85 md:text-lg max-w-lg">
              We're a full-service installer — from your first phone call to the day your subsidy hits your bank.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {whyUs.map((w, i) => (
              <motion.div
                key={w}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur-sm"
              >
                <span className="h-8 w-8 rounded-full bg-secondary text-white grid place-items-center flex-shrink-0">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium">{w}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Benefits"
        title={<>Why Solar Makes Sense <span className="text-gradient-brand">Right Now</span></>}
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => {
          const Icon = iconMap[b.icon as keyof typeof iconMap] ?? Sparkles;
          return (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="p-6 rounded-3xl bg-surface border border-border hover:shadow-card transition flex items-start gap-4"
            >
              <span className="h-12 w-12 rounded-2xl bg-secondary/15 text-secondary grid place-items-center flex-shrink-0">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-lg">{b.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Long-term returns with virtually no downside.
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    { img: p1, title: "3KW Rooftop Villa", type: "Residential" },
    { img: p2, title: "12KW Office Rooftop", type: "Commercial" },
    { img: p3, title: "250KW Factory Plant", type: "Industrial" },
    { img: p4, title: "Premium Tier-1 Panels", type: "Residential" },
    { img: p5, title: "5KW Villa Installation", type: "Residential" },
    { img: p6, title: "10KW School Rooftop", type: "Institutional" },
  ];
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Projects"
        title={<>Recent <span className="text-gradient-brand">Installations</span></>}
        subtitle="A glimpse of homes, businesses and institutions we've powered."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative overflow-hidden rounded-3xl bg-surface shadow-card"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                width={1024}
                height={768}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-block px-2.5 py-1 rounded-full bg-secondary text-white text-[11px] font-semibold uppercase tracking-wider">{p.type}</span>
              <h3 className="mt-2 text-white text-lg font-semibold">{p.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Process"
        title={<>How We <span className="text-gradient-brand">Get You Solar</span></>}
        subtitle="A clear, hassle-free journey — from your first call to lifetime service."
      />
      <div className="mt-14 relative">
        <div className="hidden lg:block absolute left-0 right-0 top-8 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-7">
          {process.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative text-center"
            >
              <div className="relative mx-auto h-16 w-16 rounded-2xl gradient-brand text-white grid place-items-center font-bold text-xl shadow-glow">
                {i + 1}
              </div>
              <p className="mt-4 font-semibold text-sm">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Testimonials"
        title={<>Loved by <span className="text-gradient-brand">Homeowners & Businesses</span></>}
      />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="p-7 rounded-3xl bg-white border border-border shadow-card hover:shadow-glow transition"
          >
            <div className="flex items-center gap-1">
              {[...Array(t.rating)].map((_, k) => <Star key={k} className="h-4 w-4 fill-accent text-accent" />)}
            </div>
            <p className="mt-4 text-foreground/85">"{t.text}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-11 w-11 rounded-full gradient-brand grid place-items-center text-white font-bold">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.city}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="FAQ"
        title={<>Frequently Asked <span className="text-gradient-brand">Questions</span></>}
      />
      <div className="mt-10 max-w-3xl mx-auto space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="rounded-2xl bg-surface border border-border overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-semibold text-foreground">{f.q}</span>
              <span className={`h-8 w-8 rounded-full grid place-items-center transition ${open === i ? "gradient-brand text-white rotate-45" : "bg-white border border-border"}`}>+</span>
            </button>
            <motion.div
              initial={false}
              animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </motion.div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Have another question? <a href={`tel:${site.phones[0]}`} className="text-primary font-semibold">Call {site.phones[0]}</a>
      </p>
    </section>
  );
}

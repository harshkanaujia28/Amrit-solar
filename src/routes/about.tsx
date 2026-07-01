import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Target, Heart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import aboutImg from "@/assets/about-team.jpg";
import { stats, whyUs } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Amrit Solar Solutions — Gorakhpur's Trusted Solar Installer" },
      { name: "description", content: "5+ years, 1000+ homes powered. Meet the team behind Gorakhpur's most trusted rooftop solar company." },
      { property: "og:title", content: "About Amrit Solar Solutions" },
      { property: "og:description", content: "Founded by Amrit Chaubey. 500+ projects across eastern Uttar Pradesh." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Award, title: "Quality First", desc: "Only Tier-1 BIS-certified panels and MNRE-approved inverters." },
  { icon: Users, title: "Customer Obsession", desc: "Personal attention from survey to subsidy disbursal." },
  { icon: Target, title: "Transparent Pricing", desc: "Clear quotations. No hidden charges. Ever." },
  { icon: Heart, title: "Local Roots", desc: "Born in Gorakhpur, serving eastern UP with pride." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Your Trusted Solar Partner<br /> in <span className="text-gradient-brand">Gorakhpur</span></>}
        subtitle="Founded by Amrit Chaubey, we're a full-service solar company built on quality, transparency and lifetime support."
      />

      <section className="container-x mt-16 grid lg:grid-cols-2 gap-12 items-center">
        <motion.img
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          src={aboutImg}
          alt="Amrit Solar installation team"
          width={1280}
          height={1280}
          loading="lazy"
          className="rounded-3xl w-full aspect-square object-cover shadow-glow ring-1 ring-black/5"
        />
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Amrit Solar Solutions started with a simple observation: homeowners in Gorakhpur wanted solar,
            but the process was intimidating — too many vendors, unclear subsidies, poor after-sales support.
            We built a company that fixes all three.
          </p>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Today, our in-house engineering, installation and service teams have completed 500+ projects
            across residential, commercial and industrial segments, with a 98% customer satisfaction rating.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full gradient-brand text-white font-semibold shadow-glow hover:translate-y-[-2px] transition">
            Talk to our team <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      <section className="container-x mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-6 rounded-3xl gradient-brand text-white shadow-glow text-center">
            <p className="text-4xl md:text-5xl font-bold">{s.value}</p>
            <p className="mt-1 text-sm text-white/85">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="container-x mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-soft text-secondary text-xs font-semibold uppercase tracking-wider">Our Values</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">What We <span className="text-gradient-brand">Stand For</span></h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-7 rounded-3xl bg-surface border border-border hover:shadow-card transition text-center"
            >
              <span className="mx-auto h-14 w-14 rounded-2xl gradient-brand text-white grid place-items-center shadow-soft">
                <v.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <div className="rounded-3xl bg-surface border border-border p-10 md:p-14">
          <h2 className="text-3xl md:text-4xl font-bold">Why customers pick us</h2>
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {whyUs.map((w) => (
              <div key={w} className="flex items-center gap-3 rounded-2xl bg-white border border-border px-4 py-3">
                <span className="h-8 w-8 rounded-full gradient-brand text-white grid place-items-center flex-shrink-0">✓</span>
                <span className="text-sm font-medium">{w}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

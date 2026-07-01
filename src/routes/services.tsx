import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Home as HomeIcon, Building2, Factory, Wrench, Gauge, Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { services } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Solar Services — Rooftop, Commercial, Industrial | Amrit Solar Solutions" },
      { name: "description", content: "Complete solar services: rooftop installation, commercial & industrial solar, net metering, maintenance and consultation." },
      { property: "og:title", content: "Solar Services — Amrit Solar Solutions" },
      { property: "og:description", content: "One team for design, installation, subsidy, net metering and lifetime service." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const iconMap = { Home: HomeIcon, Building2, Factory, Wrench, Gauge, Sparkles } as const;

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Complete Solar Solutions <span className="text-gradient-brand">Under One Roof</span></>}
        subtitle="From free site visits and subsidy paperwork to installation, net metering and lifetime service — we do it all."
      />

      <section className="container-x mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Sparkles;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative p-7 rounded-3xl bg-white border border-border shadow-card hover:shadow-glow hover:-translate-y-1 transition overflow-hidden"
            >
              <div aria-hidden className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition" />
              <div className="relative h-14 w-14 rounded-2xl gradient-brand grid place-items-center text-white shadow-soft group-hover:scale-110 transition">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <Link to="/contact" className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Get a quote <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </section>

      <section className="container-x mt-24">
        <div className="rounded-3xl bg-surface border border-border p-10 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-secondary-soft text-secondary text-xs font-semibold uppercase tracking-wider">Included with every project</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">Turnkey delivery, <span className="text-gradient-brand">zero headache</span></h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Every installation includes free site survey, custom system design, government
              paperwork, DISCOM liaison, commissioning and post-installation training.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {["Free site visit","Custom system design","Subsidy application","DISCOM approval","Net-meter installation","Commissioning & testing","5-year workmanship warranty","AMC plans available"].map((f) => (
              <div key={f} className="flex items-center gap-3 rounded-2xl bg-white border border-border px-4 py-3">
                <span className="h-8 w-8 rounded-full gradient-brand text-white grid place-items-center flex-shrink-0">✓</span>
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

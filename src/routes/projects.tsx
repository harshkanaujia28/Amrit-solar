import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import p1 from "@/assets/project-residential.jpg";
import p2 from "@/assets/project-commercial.jpg";
import p3 from "@/assets/project-industrial.jpg";
import p4 from "@/assets/project-close.jpg";
import p5 from "@/assets/project-villa.jpg";
import p6 from "@/assets/project-school.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Solar Projects — Residential, Commercial & Industrial | Amrit Solar" },
      { name: "description", content: "Explore 500+ solar installations by Amrit Solar Solutions across Gorakhpur & eastern UP." },
      { property: "og:title", content: "Solar Projects — Amrit Solar Solutions" },
      { property: "og:description", content: "Rooftop, commercial and industrial solar projects delivered on time and on budget." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

const items = [
  { img: p1, title: "3KW Rooftop Villa", type: "Residential", city: "Gorakhpur", size: "3 KW" },
  { img: p2, title: "12KW Office Rooftop", type: "Commercial", city: "Gorakhpur", size: "12 KW" },
  { img: p3, title: "250KW Factory Plant", type: "Industrial", city: "Deoria", size: "250 KW" },
  { img: p4, title: "Tier-1 Premium Panels", type: "Residential", city: "Kushinagar", size: "5 KW" },
  { img: p5, title: "Villa Sunset Install", type: "Residential", city: "Gorakhpur", size: "5 KW" },
  { img: p6, title: "10KW School Rooftop", type: "Institutional", city: "Basti", size: "10 KW" },
];

function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title={<>Installations that <span className="text-gradient-brand">Perform</span></>}
        subtitle="A selection of residential, commercial, industrial and institutional systems we've commissioned across eastern Uttar Pradesh."
      />

      <section className="container-x mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <motion.div
            key={p.title + i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-3xl bg-surface shadow-card hover:shadow-glow transition"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex items-center gap-2">
                <span className="inline-block px-2.5 py-1 rounded-full bg-secondary text-white text-[11px] font-semibold uppercase tracking-wider">{p.type}</span>
                <span className="inline-block px-2.5 py-1 rounded-full bg-accent text-foreground text-[11px] font-semibold">{p.size}</span>
              </div>
              <h3 className="mt-2 text-white text-lg font-semibold">{p.title}</h3>
              <p className="text-white/70 text-xs">{p.city}, UP</p>
            </div>
          </motion.div>
        ))}
      </section>

      <CtaBanner />
    </>
  );
}

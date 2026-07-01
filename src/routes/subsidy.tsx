import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, BadgeIndianRupee, FileCheck, Building2, Zap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { subsidyTiers, subsidyTimeline } from "@/data/site";

export const Route = createFileRoute("/subsidy")({
  head: () => ({
    meta: [
      { title: "PM Surya Ghar Muft Bijli Yojana — Subsidy Assistance | Amrit Solar" },
      { name: "description", content: "End-to-end PM Surya Ghar subsidy assistance in Gorakhpur. Portal registration, DISCOM approval, inspection & subsidy disbursal." },
      { property: "og:title", content: "PM Surya Ghar Subsidy — Amrit Solar Solutions" },
      { property: "og:description", content: "Get up to ₹78,000 government subsidy on your rooftop solar installation." },
      { property: "og:url", content: "/subsidy" },
    ],
    links: [{ rel: "canonical", href: "/subsidy" }],
  }),
  component: Subsidy,
});

const docs = [
  "Aadhaar Card of applicant",
  "Latest electricity bill (last 3 months)",
  "PAN Card",
  "Cancelled cheque / bank passbook",
  "Roof ownership proof",
  "Passport-sized photograph",
];

function Subsidy() {
  return (
    <>
      <PageHero
        eyebrow="Government Scheme"
        title={<>PM Surya Ghar <span className="text-gradient-brand">Muft Bijli Yojana</span></>}
        subtitle="Central government subsidy of up to ₹78,000 for residential rooftop solar. We handle the entire application, approvals and disbursal."
      />

      <section className="container-x mt-8 grid gap-5 md:grid-cols-3">
        {subsidyTiers.map((t, i) => (
          <motion.div
            key={t.size}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl bg-white p-8 shadow-card border border-border hover:shadow-glow hover:-translate-y-1 transition"
          >
            <span className="h-12 w-12 rounded-2xl gradient-brand text-white grid place-items-center shadow-soft">
              <BadgeIndianRupee className="h-6 w-6" />
            </span>
            <p className="mt-5 text-sm font-semibold text-secondary">{t.size} System</p>
            <p className="mt-2 text-3xl md:text-4xl font-bold text-primary">{t.amount}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
          </motion.div>
        ))}
      </section>

      <section className="container-x mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-soft text-secondary text-xs font-semibold uppercase tracking-wider">Process</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">Simple, transparent <span className="text-gradient-brand">subsidy journey</span></h2>
        </div>
        <div className="mt-12 relative">
          <div className="hidden lg:block absolute left-0 right-0 top-8 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {subsidyTimeline.map((step, i) => (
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

      <section className="container-x mt-24 grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-surface border border-border p-8 md:p-10">
          <span className="h-12 w-12 rounded-2xl bg-primary text-white grid place-items-center shadow-soft">
            <FileCheck className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-2xl font-bold">Documents Required</h3>
          <ul className="mt-5 space-y-3">
            {docs.map((d) => (
              <li key={d} className="flex items-start gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary/15 text-secondary grid place-items-center text-xs mt-0.5">✓</span>
                <span className="text-sm text-foreground/85">{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl gradient-brand text-white p-8 md:p-10 shadow-glow relative overflow-hidden">
          <div aria-hidden className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
          <span className="relative h-12 w-12 rounded-2xl bg-white/15 grid place-items-center">
            <Zap className="h-6 w-6" />
          </span>
          <h3 className="relative mt-5 text-2xl font-bold">Expected Savings</h3>
          <p className="relative mt-3 text-white/85">A typical 3KW system in Gorakhpur generates ~360 units/month, saving ₹3,500–₹4,500 on the electricity bill.</p>
          <div className="relative mt-6 grid grid-cols-3 gap-3">
            {[
              { l: "Monthly", v: "₹4,200" },
              { l: "Yearly", v: "₹50,400" },
              { l: "25 Years", v: "₹12L+" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center">
                <p className="text-xl md:text-2xl font-bold">{s.v}</p>
                <p className="text-xs text-white/80 mt-0.5">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x mt-16 rounded-3xl bg-accent/10 border border-accent/30 p-6 md:p-8">
        <div className="flex items-start gap-4">
          <span className="h-10 w-10 rounded-2xl bg-accent text-foreground grid place-items-center flex-shrink-0">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold">Disclaimer</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Subsidy amounts, eligibility and process steps are as per current Government of India / MNRE
              guidelines and may change. Final subsidy is credited by the government post-installation and inspection.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function CtaBanner() {
  return (
    <section className="container-x mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl gradient-brand text-white p-10 md:p-16 shadow-glow"
      >
        <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Ready to Save Thousands <span className="text-accent">Every Year?</span>
          </h2>
          <p className="mt-4 text-white/85 md:text-lg">
            Book a free site visit today. Our engineer will assess your rooftop, design a system,
            and walk you through the PM Surya Ghar subsidy — all at no cost.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-primary font-semibold shadow-soft hover:translate-y-[-2px] transition"
            >
              <Calendar className="h-5 w-5" /> Book Free Site Visit
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary text-white font-semibold hover:opacity-90 transition"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp Now
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

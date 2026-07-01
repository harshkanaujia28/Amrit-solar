import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: ReactNode; subtitle?: string; children?: ReactNode; }) {
  return (
    <section className="hero-sun pt-36 pb-20">
      <div className="container-x text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow && (
            <span className="inline-block px-3 py-1 rounded-full bg-secondary-soft text-secondary text-xs font-semibold uppercase tracking-wider">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          {subtitle && <p className="mt-5 text-base md:text-lg text-muted-foreground">{subtitle}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}

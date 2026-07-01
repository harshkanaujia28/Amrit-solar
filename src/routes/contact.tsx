import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, MapPin, Instagram, Mail, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Amrit Solar Solutions — Free Site Visit in Gorakhpur" },
      { name: "description", content: "Book a free solar site visit. Call 8081433831 or WhatsApp us. Address: Balihari Dham, Gorakhpur." },
      { property: "og:title", content: "Contact Amrit Solar Solutions" },
      { property: "og:description", content: "Free consultation and site visit. WhatsApp, call or fill the form." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's Go <span className="text-gradient-brand">Solar</span></>}
        subtitle="Free site visit, honest quote, complete subsidy support. Reach out — we usually reply within minutes."
      />

      <section className="container-x mt-8 grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="rounded-3xl gradient-brand text-white p-8 shadow-glow relative overflow-hidden">
            <div aria-hidden className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
            <h3 className="relative text-xl font-bold">{site.name}</h3>
            <p className="relative text-white/80 text-sm">Owner: {site.owner}</p>
            <div className="relative mt-6 space-y-4 text-sm">
              <a href={`tel:${site.phones[0]}`} className="flex items-start gap-3 hover:text-white">
                <Phone className="h-5 w-5 mt-0.5 text-accent" />
                <div>
                  <p className="font-semibold">{site.phones[0]}</p>
                  <p className="text-white/70">{site.phones[1]}</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-accent" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state}</span>
              </div>
              <a href={site.instagramUrl} target="_blank" rel="noopener" className="flex items-start gap-3">
                <Instagram className="h-5 w-5 mt-0.5 text-accent" />
                <span>@{site.instagram}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 text-accent" />
                <span>{site.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 mt-0.5 text-accent" />
                <span>Mon–Sat · 9:00 AM – 7:00 PM</span>
              </div>
            </div>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank" rel="noopener"
              className="relative mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-secondary text-white font-semibold shadow-soft hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-border shadow-card h-64">
            <iframe
              title="Amrit Solar Solutions location"
              src="https://www.google.com/maps?q=Gorakhpur,Uttar+Pradesh&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-3 rounded-3xl bg-white border border-border p-8 md:p-10 shadow-card"
        >
          <h3 className="text-2xl md:text-3xl font-bold">Request a Free Consultation</h3>
          <p className="mt-2 text-sm text-muted-foreground">Fill this quick form. We'll call you back the same day.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </motion.div>
      </section>
    </>
  );
}

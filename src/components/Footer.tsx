import { Link } from "@tanstack/react-router";
import { Instagram, Phone, MapPin, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-dark text-white/80 pt-20 pb-8 mt-24">
      <div className="container-x grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <Logo variant="dark" />
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Amrit Solar Solutions is Gorakhpur's trusted rooftop solar partner —
            installation, PM Surya Ghar subsidy, net metering and lifetime service
            for homes, businesses and industries.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-secondary" />
              <span>{site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-secondary" />
              <a href={`tel:${site.phones[0]}`} className="hover:text-white">{site.phones[0]}</a>
              <span className="text-white/40">·</span>
              <a href={`tel:${site.phones[1]}`} className="hover:text-white">{site.phones[1]}</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-secondary" />
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/subsidy" className="hover:text-white">Government Subsidy</Link></li>
            <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark hover:bg-white/10 transition text-sm"
          >
            <Instagram className="h-4 w-4" /> @{site.instagram}
          </a>
          <p className="mt-6 text-xs text-white/50">
            Government scheme brands shown are for compatibility reference only.
          </p>
        </div>
      </div>

      <div className="container-x mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Built with care in Gorakhpur, Uttar Pradesh.</p>
      </div>
    </footer>
  );
}

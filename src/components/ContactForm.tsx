import { useState } from "react";
import { toast } from "sonner";

const roofs = ["RCC / Concrete", "Metal / Tin", "Tile", "Ground Mount", "Other"];

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // No backend — simulate submission and give the user a WhatsApp fallback.
    const data = new FormData(e.currentTarget);
    const msg = [
      `Hi Amrit Solar, I'd like a free consultation.`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `City: ${data.get("city")}`,
      `Monthly Bill: ${data.get("bill")}`,
      `Roof: ${data.get("roof")}`,
      `Message: ${data.get("message")}`,
    ].join("\n");
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! Opening WhatsApp to confirm your request.");
      window.open(`https://wa.me/918081433831?text=${encodeURIComponent(msg)}`, "_blank");
      (e.target as HTMLFormElement).reset();
    }, 500);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <Field label="Full Name" name="name" required placeholder="Your name" />
      <Field label="Phone Number" name="phone" required type="tel" placeholder="10-digit mobile" />
      <Field label="City" name="city" required placeholder="Gorakhpur" />
      <Field label="Monthly Electricity Bill (₹)" name="bill" type="number" placeholder="e.g. 4500" />
      <div className="md:col-span-1">
        <label className="text-sm font-medium text-foreground/80">Roof Type</label>
        <select name="roof" required className="mt-1.5 w-full h-12 px-4 rounded-2xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/30">
          {roofs.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="md:col-span-1">
        <Field label="Preferred Callback" name="callback" placeholder="e.g. Today evening" />
      </div>
      <div className="md:col-span-2">
        <label className="text-sm font-medium text-foreground/80">Message</label>
        <textarea name="message" rows={4} placeholder="Tell us about your requirement…" className="mt-1.5 w-full px-4 py-3 rounded-2xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/30" />
      </div>
      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full gradient-brand text-white font-semibold shadow-glow hover:translate-y-[-2px] transition disabled:opacity-70"
        >
          {loading ? "Sending…" : "Request Free Consultation"}
        </button>
        <p className="mt-3 text-xs text-muted-foreground">
          By submitting, you agree to be contacted about your solar enquiry.
        </p>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string; }) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground/80">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full h-12 px-4 rounded-2xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}

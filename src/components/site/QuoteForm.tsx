import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { sendEmail } from "@/lib/send-email-client";
import { SERVICES } from "@/lib/site";

interface QuoteFormProps {
  title?: string;
  subtitle?: string;
  pickupPlaceholder?: string;
  destinationPlaceholder?: string;
  scrollToTopOnSuccess?: boolean;
}

export function QuoteForm({
  title = "Quote request",
  subtitle = "All fields marked with * are required.",
  pickupPlaceholder,
  destinationPlaceholder,
  scrollToTopOnSuccess = false,
}: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending">("idle");
  const [error, setError] = useState<string | null>(null);

  if (submitted) {
    return (
      <div className="rounded-3xl bg-card border border-border p-10 shadow-soft text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full gradient-brand text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-navy">Request received</h2>
        <p className="mt-2 text-muted-foreground">
          Thanks — a move coordinator will be in touch within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-border bg-section px-5 py-2.5 text-sm font-semibold text-navy hover:border-primary/50 transition-colors"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("pending");
        setError(null);

        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);

        try {
          await sendEmail({
            type: "quote",
            name: formData.get("name")?.toString().trim() ?? "",
            email: formData.get("email")?.toString().trim() ?? "",
            phone: formData.get("phone")?.toString().trim() ?? "",
            message: formData.get("message")?.toString().trim() ?? "",
            details: {
              subject: formData.get("subject")?.toString().trim() ?? "",
              pickup: formData.get("pickup")?.toString().trim() ?? "",
              destination: formData.get("destination")?.toString().trim() ?? "",
              date: formData.get("date")?.toString().trim() ?? "",
              property: formData.get("property")?.toString().trim() ?? "",
              bedrooms: formData.get("bedrooms")?.toString().trim() ?? "",
              service: formData.get("service")?.toString().trim() ?? "",
            },
          });
          form.reset();
          setStatus("idle");
          setSubmitted(true);
          if (scrollToTopOnSuccess) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } catch (err) {
          setStatus("idle");
          setError(err instanceof Error ? err.message : "Unable to send quote request. Please try again.");
        }
      }}
      className="rounded-3xl bg-card border border-border p-7 md:p-10 shadow-soft"
    >
      <h2 className="text-xl md:text-2xl font-semibold text-navy">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>

      <fieldset className="mt-8">
        <legend className="text-sm font-semibold text-navy">Your details</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" required />
          <Field label="Phone" name="phone" type="tel" required />
          <div className="sm:col-span-2">
            <Field label="Email" name="email" type="email" required />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-sm font-semibold text-navy">Move details</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Pickup address" name="pickup" placeholder={pickupPlaceholder} required />
          <Field label="Destination address" name="destination" placeholder={destinationPlaceholder} required />
          <Field label="Moving date" name="date" type="date" required />
          <SelectField
            label="Property type"
            name="property"
            options={["Flat / Apartment", "House", "Office", "Studio", "Storage unit", "Other"]}
          />
          <SelectField
            label="Number of bedrooms"
            name="bedrooms"
            options={["Studio", "1", "2", "3", "4", "5+", "N/A"]}
          />
          <SelectField
            label="Services required"
            name="service"
            options={SERVICES.map((s) => s.title)}
          />
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-sm font-semibold text-navy">Anything else?</legend>
        <div className="mt-4">
          <Field label="Message" name="message" as="textarea" />
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={status === "pending"}
        className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground btn-glow disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "pending" ? "Sending..." : "Submit quote request"}
      </button>
      {error && <p className="mt-4 text-sm text-destructive text-center">{error}</p>}
      <p className="mt-3 text-xs text-muted-foreground text-center">
        By submitting, you agree to our privacy policy. We never share your details.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  as,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "textarea";
  placeholder?: string;
  required?: boolean;
}) {
  const cls =
    "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors";
  return (
    <label className="block text-sm font-medium text-navy">
      {label} {required && <span className="text-accent">*</span>}
      {as === "textarea" ? (
        <textarea name={name} required={required} rows={4} placeholder={placeholder} className={cls} />
      ) : (
        <input name={name} type={type} required={required} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      <select
        name={name}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
        defaultValue=""
      >
        <option value="" disabled>
          Please select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

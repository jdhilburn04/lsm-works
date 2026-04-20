"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  { label: "Your Info", fields: ["name", "company"] },
  { label: "Your Website", fields: ["website"] },
  { label: "Growth Blocker", fields: ["blocker"] },
  { label: "Book a Time", fields: ["time"] },
];

export function FinalCTA() {
  const [step, setStep] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", website: "", blocker: "", time: "" });
  const firstInputRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(null);

  const update = (field: string, value: string) => setForm({ ...form, [field]: value });

  /* Focus the first input after step transitions (not on initial load) */
  useEffect(() => {
    if (hasInteracted && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [step, hasInteracted]);

  const handleNext = () => {
    setHasInteracted(true);
    if (step < steps.length - 1) setStep(step + 1);
    else setSubmitted(true);
  };

  const handleBack = () => {
    setHasInteracted(true);
    setStep(step - 1);
  };

  if (submitted) {
    return (
      <section className="py-24 section-navy" aria-label="Form submitted" role="status">
        <div className="mx-auto max-w-xl px-4 text-center">
          <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" aria-hidden="true" />
          <h2 className="font-[var(--font-outfit)] text-3xl font-bold text-white mb-4">
            You&apos;re booked!
          </h2>
          <p className="text-white/70">
            We&apos;ll send you a calendar invite shortly. Looking forward to your free growth audit.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 section-navy" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 id="cta-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Grow?
          </h2>
          <p className="text-lg text-white/70">
            Book a free 30-minute growth audit. No commitments, no pressure — just actionable insights.
          </p>
        </div>

        {/* Progress bar with aria */}
        <div className="flex items-center gap-2 mb-8" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={steps.length} aria-label={`Step ${step + 1} of ${steps.length}`}>
          {steps.map((s, i) => (
            <div key={s.label} className="flex-1">
              <div className={`h-1.5 rounded-full transition-colors duration-200 ${i <= step ? "bg-primary" : "bg-white/20"}`} />
              <p className={`text-xs mt-1 ${i <= step ? "text-primary" : "text-white/40"}`}>{s.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-navy-light p-8">
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white mb-1.5">
                  Full Name <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  ref={firstInputRef as React.Ref<HTMLInputElement>}
                  type="text"
                  required
                  aria-required="true"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-white mb-1.5">
                  Company <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  required
                  aria-required="true"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Acme Franchise Co."
                />
              </div>
            </div>
          )}
          {step === 1 && (
            <div>
              <label htmlFor="website" className="block text-sm font-medium text-white mb-1.5">
                Website URL <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <input
                id="website"
                ref={firstInputRef as React.Ref<HTMLInputElement>}
                type="url"
                required
                aria-required="true"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="https://yourcompany.com"
              />
            </div>
          )}
          {step === 2 && (
            <div>
              <label htmlFor="blocker" className="block text-sm font-medium text-white mb-1.5">Biggest Growth Blocker</label>
              <textarea
                id="blocker"
                ref={firstInputRef as React.Ref<HTMLTextAreaElement>}
                rows={4}
                value={form.blocker}
                onChange={(e) => update("blocker", e.target.value)}
                className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="What's the #1 thing holding your marketing back?"
              />
            </div>
          )}
          {step === 3 && (
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-white mb-1.5">
                Preferred Meeting Time <span className="text-primary" aria-hidden="true">*</span>
              </label>
              <select
                id="time"
                ref={firstInputRef as React.Ref<HTMLSelectElement>}
                required
                aria-required="true"
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">Select a time...</option>
                <option value="morning">Morning (9 AM – 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM – 3 PM)</option>
                <option value="late">Late Afternoon (3 PM – 5 PM)</option>
              </select>
              <p className="text-xs text-white/40 mt-2">
                We&apos;ll send you a calendar link to pick an exact slot.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between mt-6">
            {step > 0 ? (
              <button
                onClick={handleBack}
                className="inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors min-h-[44px]"
              >
              Back
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-navy hover:bg-accent transition-colors min-h-[44px]"
            >
              {step < steps.length - 1 ? "Next" : "Book My Free Audit"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

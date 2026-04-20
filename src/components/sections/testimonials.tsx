"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, User } from "lucide-react";
import { testimonials } from "@/content/data";

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="py-24 bg-card border-y border-border" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">What Clients Say</p>
          <h2 id="testimonials-heading" className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-bold text-foreground">
            Client Testimonials
          </h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              id="testimonial-content"
              role="tabpanel"
              aria-label={`Testimonial ${current + 1} of ${testimonials.length}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
                exit: { duration: 0.15 },
              }}
              className="text-center"
            >
              <Quote className="h-10 w-10 text-primary/30 mx-auto mb-6" aria-hidden="true" />
              <blockquote className="text-xl sm:text-2xl text-foreground leading-relaxed font-medium mb-8 max-w-3xl mx-auto">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex flex-col items-center gap-3">
                {/* Headshot placeholder */}
                <div className="h-14 w-14 rounded-full bg-secondary border-2 border-border flex items-center justify-center">
                  <User className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.title}, {t.company}</p>
                </div>
                <div className="inline-flex items-center rounded-full bg-success/10 px-3 py-1">
                  <span className="font-[var(--font-jetbrains-mono)] text-sm font-bold text-success">
                    {t.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons — 44px minimum touch target */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-12 h-11 w-11 rounded-full border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-12 h-11 w-11 rounded-full border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>
        </div>

        {/* Dots — visual is 8px but touch target is 44px via padding */}
        <div className="flex items-center justify-center gap-1 mt-8" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              role="tab"
              aria-selected={i === current}
              aria-controls="testimonial-content"
              aria-label={`Go to testimonial ${i + 1}`}
              className="p-3"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-200 ${
                  i === current ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

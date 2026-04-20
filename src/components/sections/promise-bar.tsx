"use client";

import { Zap, Calendar, MessageCircle } from "lucide-react";
import { promises } from "@/content/data";

const iconMap: Record<string, React.ElementType> = { Zap, Calendar, MessageCircle };

export function PromiseBar() {
  return (
    <section className="border-y border-border bg-card py-6" aria-label="Our promises">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
          {promises.map((promise) => {
            const Icon = iconMap[promise.icon] || Zap;
            return (
              <div key={promise.title} className="flex items-center gap-3 justify-center sm:justify-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{promise.title}</p>
                  <p className="text-xs text-muted-foreground">{promise.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

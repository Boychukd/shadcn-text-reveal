"use client";

import { TextReveal } from "@/components/ui/text-reveal";

export function TextRevealDemo() {
  return (
    <section className="flex min-h-[420px] w-full items-center justify-center bg-background px-6 py-20 text-foreground">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Text Reveal
        </p>
        <h1 className="text-balance text-5xl font-semibold leading-none tracking-tight sm:text-7xl">
          <TextReveal immediate delay={0.08} duration={1.6} lineStagger={0.16}>
            Make important headlines arrive one line at a time
          </TextReveal>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">
          <TextReveal delay={0.1} duration={1.3} lineStagger={0.1}>
            A small shadcn-compatible React component powered by Motion, built for landing pages, product sections, and editorial moments.
          </TextReveal>
        </p>
      </div>
    </section>
  );
}


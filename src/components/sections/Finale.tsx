import { ArrowRight } from "lucide-react";

import { identity } from "@/data/portfolio";
import { LineTheatre } from "./finale/LineTheatre";

/** The closing band: one last invitation beside robots and networks drawing themselves. */
export function Finale() {
  return (
    <section aria-labelledby="finale-title" data-nav-section="contact" className="pb-20 md:pb-28">
      <div className="container-x">
        <div
          data-cursor-ink="dark"
          className="grid items-end gap-x-8 gap-y-4 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground sm:p-10 lg:min-h-[min(80svh,46rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:p-14"
        >
          <div className="pb-2">
            <h2
              id="finale-title"
              className="display-type text-[clamp(1.8rem,1rem+2.4vw,3.25rem)] [text-wrap:balance]"
            >
              What should we build next?
            </h2>
            <p className="mt-4 max-w-[40ch] text-[length:var(--text-step-0)] leading-relaxed">
              Robots, neural networks, or the web app that ties them together. Tell me what you have
              in mind.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`mailto:${identity.email}`}
                data-cursor-ink="light"
                className="group inline-flex min-h-12 items-center gap-3 bg-primary-foreground rounded-lg px-6 font-semibold text-primary outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary-foreground"
              >
                Email me
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="/cv"
                className="inline-flex min-h-12 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-primary-foreground"
              >
                Read my CV
              </a>
            </div>
          </div>
          <LineTheatre className="order-first aspect-square sm:aspect-[5/4] w-full bg-primary lg:order-none lg:aspect-auto lg:h-full lg:min-h-[28rem]" />
        </div>
      </div>
    </section>
  );
}
